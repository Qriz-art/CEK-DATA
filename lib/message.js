// lib/message.js
// Satu tempat untuk menyusun teks pengumuman hadiah.
// Dipakai oleh preview (client) supaya preview dan pesan terkirim selalu sama.

export const GAME_LABEL = {
  ml: "MLBB",
  ff: "Free Fire",
};

export const GAME_ICON = {
  ml: "🎮",
  ff: "🔥",
};

/**
 * Susun pesan pengumuman.
 * @param {{ game: "ml"|"ff", playerName: string, reward: string, triolandNick: string, gameLink: string }} data
 * @returns {string}
 */
export function buildMessage({ game, playerName, reward, triolandNick, gameLink }) {
  const lines = [
    "✨ === PENGUMUMAN HADIAH === ✨",
    "",
    `${GAME_ICON[game]} Game ${GAME_LABEL[game]}`,
    `👤 Nickname: ${playerName}`,
    `💎 Hadiah: ${reward}`,
    "",
    "🌍 Game Trioland",
    `👤 Nickname: ${triolandNick}`,
    "",
    "🎉 Selamat! Hadiah sudah dikirim.",
    "",
    "Ikut serta dan dapatkan 👇",
    "",
    "🎮 Mainkan Game-nya di sini",
    `🔗 ${gameLink}`,
    "",
    "Terima kasih sudah berpartisipasi! 🥳",
  ];

  return lines.join("\n");
}
