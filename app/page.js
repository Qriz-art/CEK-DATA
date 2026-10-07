"use client";

// app/page.js
// Halaman utama Game Reward Checker.

import { useCallback, useEffect, useMemo, useState } from "react";
import GameSelector from "@/components/GameSelector";
import PlayerChecker from "@/components/PlayerChecker";
import RewardSelector from "@/components/RewardSelector";
import TriolandFields, { DEFAULT_GAME_LINK } from "@/components/TriolandFields";
import MessagePreview from "@/components/MessagePreview";
import TelegramButton from "@/components/TelegramButton";
import History from "@/components/History";
import { buildMessage, GAME_LABEL } from "@/lib/message";

const HISTORY_KEY = "grc_history";

// Format tanggal & jam: 07/10/2026 19:30
function formatDateTime(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return (
    `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ` +
    `${pad(date.getHours())}:${pad(date.getMinutes())}`
  );
}

export default function HomePage() {
  const [game, setGame] = useState("ml");

  // Data pemain
  const [playerId, setPlayerId] = useState("");
  const [serverId, setServerId] = useState("");
  const [player, setPlayer] = useState(null);
  const [loadingPlayer, setLoadingPlayer] = useState(false);
  const [playerError, setPlayerError] = useState("");

  // Hadiah & Trioland
  const [reward, setReward] = useState("");
  const [triolandNick, setTriolandNick] = useState("");
  const [gameLink, setGameLink] = useState(DEFAULT_GAME_LINK);

  // Status aksi
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState(null);

  // Riwayat
  const [history, setHistory] = useState([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);

  // --- Riwayat: baca & simpan ke localStorage ---
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(HISTORY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch (err) {
      // localStorage tidak tersedia (mode privat) -> abaikan
    }
    setHistoryLoaded(true);
  }, []);

  useEffect(() => {
    if (!historyLoaded) return;
    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch (err) {
      // diamkan saja kalau penyimpanan penuh/tidak tersedia
    }
  }, [history, historyLoaded]);

  // --- Preview pesan (otomatis berubah saat data berubah) ---
  const message = useMemo(
    () =>
      buildMessage({
        game,
        playerName: player?.name || `[NICKNAME ${GAME_LABEL[game].toUpperCase()}]`,
        reward: reward || "[HADIAH]",
        triolandNick: triolandNick.trim() || "[NICKNAME TRIOLAND]",
        gameLink: gameLink.trim() || "[LINK GAME]",
      }),
    [game, player, reward, triolandNick, gameLink]
  );

  // --- Ganti game ---
  function handleGameChange(nextGame) {
    if (nextGame === game) return;
    setGame(nextGame);
    setPlayer(null);
    setReward("");
    setPlayerError("");
    setStatus(null);
  }

  // --- Cek nickname lewat API route (server-side) ---
  const handleCheck = useCallback(async () => {
    const id = playerId.trim();

    if (!id) {
      setPlayer(null);
      setPlayerError("Silakan isi ID Pemain terlebih dahulu.");
      return;
    }
    if (game === "ml" && !serverId.trim()) {
      setPlayer(null);
      setPlayerError("Silakan isi Server ID terlebih dahulu.");
      return;
    }

    setLoadingPlayer(true);
    setPlayerError("");
    setPlayer(null);

    try {
      const params = new URLSearchParams({ id });
      if (game === "ml") params.set("server", serverId.trim());

      const res = await fetch(`/api/nickname/${game}?${params.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok && data?.name) {
        setPlayer({
          name: data.name,
          id: data.id || id,
          server: data.server || (game === "ml" ? serverId.trim() : ""),
        });
        setStatus(null);
      } else if (res.status === 404) {
        setPlayerError("Pemain tidak ditemukan. Periksa kembali ID dan Server ID.");
      } else {
        setPlayerError(
          data?.message ||
            "Tidak dapat terhubung ke server nickname. Silakan coba lagi beberapa saat."
        );
      }
    } catch (err) {
      setPlayerError(
        "Tidak dapat terhubung ke server nickname. Silakan coba lagi beberapa saat."
      );
    } finally {
      setLoadingPlayer(false);
    }
  }, [game, playerId, serverId]);

  // --- Validasi sebelum kirim ---
  function validate() {
    if (!playerId.trim()) return "Silakan isi ID Pemain terlebih dahulu.";
    if (!player) return "Silakan cek nickname pemain terlebih dahulu.";
    if (!reward) return "Pilih hadiah terlebih dahulu.";
    if (!triolandNick.trim()) return "Isi Nickname Trioland terlebih dahulu.";
    if (!gameLink.trim()) return "Isi Link Game Trioland terlebih dahulu.";
    return null;
  }

  function addHistory(statusText) {
    const now = new Date();
    setHistory((prev) =>
      [
        {
          id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
          datetime: formatDateTime(now),
          game,
          playerName: player.name,
          playerId: player.id,
          reward,
          triolandNick: triolandNick.trim(),
          status: statusText,
        },
        ...prev,
      ].slice(0, 50)
    );
  }

  // --- Kirim ke Telegram lewat API route ---
  async function handleSend() {
    const problem = validate();
    if (problem) {
      setCopied(false);
      setStatus({ type: "error", text: problem });
      return;
    }

    setSending(true);
    setCopied(false);
    setStatus(null);

    try {
      const res = await fetch("/api/send-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: message }),
      });
      const data = await res.json().catch(() => null);

      if (res.ok && data?.ok) {
        setStatus({ type: "success", text: "Pesan berhasil dikirim ke Telegram!" });
        addHistory("Terkirim");
      } else {
        setStatus({
          type: "error",
          text: data?.message || "Gagal mengirim pesan. Coba lagi beberapa saat.",
        });
        addHistory("Gagal");
      }
    } catch (err) {
      setStatus({
        type: "error",
        text: "Gagal mengirim pesan. Periksa koneksi internet lalu coba lagi.",
      });
      addHistory("Gagal");
    } finally {
      setSending(false);
    }
  }

  // --- Copy pesan ---
  async function handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(message);
      } else {
        // Fallback untuk browser lama
        const el = document.createElement("textarea");
        el.value = message;
        el.style.position = "fixed";
        el.style.opacity = "0";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      setCopied(true);
      setStatus(null);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      setStatus({ type: "error", text: "Gagal menyalin pesan. Coba lagi." });
    }
  }

  // --- Reset (link game tetap disimpan) ---
  function handleReset() {
    setPlayerId("");
    setServerId("");
    setPlayer(null);
    setPlayerError("");
    setReward("");
    setTriolandNick("");
    setStatus(null);
    setCopied(false);
  }

  function handleClearHistory() {
    setHistory([]);
    try {
      window.localStorage.removeItem(HISTORY_KEY);
    } catch (err) {
      // abaikan
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-6 sm:py-10">
      {/* Header */}
      <header className="mb-5 text-center">
        <h1 className="text-2xl font-extrabold tracking-tight text-brand-700 sm:text-3xl">
          🎁 GAME REWARD CHECKER
        </h1>
        <p className="mt-1 text-sm text-slate-500 sm:text-base">
          Tool pribadi untuk cek nickname dan mengirim pengumuman hadiah
        </p>
      </header>

      <div className="space-y-4">
        {/* Pilih game */}
        <section className="card">
          <h2 className="card-title">🎮 Pilih Game</h2>
          <GameSelector game={game} onChange={handleGameChange} />
        </section>

        {/* Cek nickname */}
        <PlayerChecker
          game={game}
          playerId={playerId}
          onPlayerIdChange={setPlayerId}
          serverId={serverId}
          onServerIdChange={setServerId}
          onCheck={handleCheck}
          loading={loadingPlayer}
          error={playerError}
          player={player}
        />

        {/* Tahap berikutnya hanya muncul setelah nickname ditemukan */}
        {player && (
          <div className="animate-fade-up space-y-4">
            <RewardSelector game={game} value={reward} onChange={setReward} />

            <TriolandFields
              triolandNick={triolandNick}
              onTriolandNickChange={setTriolandNick}
              gameLink={gameLink}
              onGameLinkChange={setGameLink}
            />

            <MessagePreview message={message} />

            <TelegramButton
              onSend={handleSend}
              onCopy={handleCopy}
              onReset={handleReset}
              sending={sending}
              copied={copied}
              status={status}
              disabled={false}
            />
          </div>
        )}

        {/* Riwayat selalu tampil */}
        <History history={history} onClear={handleClearHistory} />
      </div>

      <footer className="mt-8 text-center text-xs text-slate-400">
        Tool pribadi · Token Telegram aman di server
      </footer>
    </main>
  );
}
