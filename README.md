# 🎁 Game Reward Checker

Tool pribadi untuk mengecek nickname pemain **Mobile Legends** / **Free Fire**
berdasarkan ID pemain, lalu membuat pesan pengumuman hadiah dan mengirimkannya
ke **Telegram**.

Dibuat dengan **Next.js (JavaScript)** + **Tailwind CSS**.
Token Telegram disimpan di server, **tidak pernah** dikirim ke browser.

---

## 1. Struktur Folder

```
game-reward-checker/
├── app/
│   ├── api/
│   │   ├── nickname/
│   │   │   ├── ff/route.js        # API cek nickname Free Fire
│   │   │   └── ml/route.js        # API cek nickname Mobile Legends
│   │   └── send-telegram/route.js # API kirim pesan ke Telegram (token di sini)
│   ├── globals.css                # style dasar + class .card/.input/.btn
│   ├── icon.svg                   # favicon
│   ├── layout.js                  # kerangka halaman
│   └── page.js                    # HALAMAN UTAMA (semua logika ada di sini)
├── components/
│   ├── GameSelector.js            # tab MLBB / Free Fire
│   ├── PlayerChecker.js           # form ID + Server + tombol cek
│   ├── RewardSelector.js          # kartu pilihan hadiah
│   ├── TriolandFields.js          # nickname Trioland + link game
│   ├── MessagePreview.js          # preview pesan Telegram
│   ├── TelegramButton.js          # tombol kirim / copy / reset
│   └── History.js                 # riwayat pengiriman
├── lib/
│   ├── nickname.js                # helper panggil API isan.eu.org
│   ├── telegram.js                # helper kirim ke Telegram Bot API
│   └── message.js                 # penyusun teks pengumuman hadiah
├── .env.example                   # contoh isi environment
├── .env.local                     # token asli (JANGAN di-commit)
├── .gitignore
├── jsconfig.json                  # supaya bisa import pakai "@/..."
├── next.config.mjs
├── package.json
├── postcss.config.mjs
└── tailwind.config.js
```

---

## 2. Isi `.env.example`

File `.env.example` berisi:

```env
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

Salin menjadi `.env.local` lalu isi nilainya:

```bash
cp .env.example .env.local
```

> ⚠️ `.env.local` sudah masuk `.gitignore`. Jangan pernah membagikan isinya
> dan jangan pernah commit ke GitHub.

---

## 3. Cara Membuat Telegram Bot

1. Buka Telegram, cari **@BotFather** (yang ada centang biru).
2. Tekan **START**, lalu kirim pesan:
   ```
   /newbot
   ```
3. BotFather akan tanya **nama bot**. Contoh: `Reward Checker Saya`
4. Lalu tanya **username bot**, harus diakhiri kata `bot`.
   Contoh: `rizki_reward_bot`
5. BotFather akan mengirim **token** seperti ini:
   ```
   1234567890:AAExxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
6. Copy token tersebut, tempel ke `.env.local`:
   ```env
   TELEGRAM_BOT_TOKEN=1234567890:AAExxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

> 🔒 Token ini seperti password. Jangan kirim ke siapa pun.

---

## 4. Cara Mendapatkan Chat ID Telegram

Pesan hanya bisa dikirim ke chat yang **sudah pernah memulai** bot.

### Langkah:

1. Buka chat bot yang baru Anda buat (cari username bot Anda di Telegram).
2. Tekan **START** atau kirim pesan apa saja, misal: `halo`.
   > Kalau tidak di-START, hasilnya error **"chat not found"**.
3. Buka link berikut di browser (ganti `<TOKEN>` dengan token Anda):
   ```
   https://api.telegram.org/bot<TOKEN>/getUpdates
   ```
   Contoh:
   ```
   https://api.telegram.org/bot1234567890:AAExxxxx/getUpdates
   ```
4. Cari bagian `"chat"` lalu lihat `"id"`:
   ```json
   {
     "ok": true,
     "result": [
       {
         "message": {
           "chat": { "id": 7657459618, "first_name": "Rizki" },
           "text": "halo"
         }
       }
     ]
   }
   ```
   Angka `7657459618` itulah **Chat ID** Anda.
5. Tempel ke `.env.local`:
   ```env
   TELEGRAM_CHAT_ID=7657459618
   ```

**Cara alternatif (tanpa getUpdates):** chat **@userinfobot** di Telegram,
bot itu langsung membalas ID Anda.

**Kalau mau kirim ke grup:** masukkan bot ke grup, kirim pesan di grup,
lalu lihat `getUpdates`. ID grup biasanya berupa angka **negatif**
(contoh `-1001234567890`).

> Kalau `getUpdates` balas `"result": []` (kosong), berarti belum ada
> pesan masuk ke bot. Kirim ulang pesan ke bot lalu refresh halaman.

---

## 5. Cara Menjalankan di Localhost

Butuh **Node.js versi 18 atau lebih baru** (cek dengan `node -v`).

```bash
# 1. Masuk ke folder project
cd "cek data"

# 2. Install semua kebutuhan (sekali saja)
npm install

# 3. Buat file environment dari contoh
cp .env.example .env.local
# lalu isi TELEGRAM_BOT_TOKEN dan TELEGRAM_CHAT_ID seperti langkah 3 & 4

# 4. Jalankan
npm run dev
```

Buka browser: **http://localhost:3000**

Setiap kali Anda mengubah kode, halaman otomatis refresh.
Hentikan server dengan `Ctrl + C`.

> Setelah mengubah isi `.env.local`, **matikan lalu jalankan ulang** server
> supaya nilainya terbaca.

### Kalau mau mode production

```bash
npm run build
npm start
```

---

## 6. Cara Deploy ke Vercel

1. Buat akun gratis di **https://vercel.com** (bisa login pakai GitHub).
2. Upload project ini ke GitHub:
   ```bash
   git init
   git add .
   git commit -m "Game Reward Checker"
   git branch -M main
   git remote add origin https://github.com/USERNAME/game-reward-checker.git
   git push -u origin main
   ```
   > Pastikan `.env.local` TIDAK ikut ter-upload (sudah ada di `.gitignore`).
3. Di Vercel, klik **Add New… → Project**.
4. Pilih repository `game-reward-checker` → klik **Import**.
5. Vercel otomatis mendeteksi Next.js. Biarkan pengaturan default.
6. **Sebelum klik Deploy**, buka bagian **Environment Variables**
   (lihat langkah 7 di bawah).
7. Klik **Deploy**, tunggu 1–2 menit.
8. Selesai. Anda dapat link seperti `https://game-reward-checker.vercel.app`.

### Update aplikasi
Setiap kali Anda `git push` ke GitHub, Vercel otomatis deploy ulang.

---

## 7. Cara Memasukkan Environment Variables di Vercel

Bisa dilakukan **saat pertama deploy** atau **setelahnya**.

### Saat pertama deploy
Di halaman Import Project, buka **Environment Variables**, lalu tambahkan:

| Name                 | Value                        |
| -------------------- | ---------------------------- |
| `TELEGRAM_BOT_TOKEN` | token bot Anda dari BotFather |
| `TELEGRAM_CHAT_ID`   | Chat ID Telegram Anda        |

Klik **Add** untuk setiap baris, pastikan ketiga centang
(**Production**, **Preview**, **Development**) terpilih.

### Setelah project sudah ter-deploy
1. Buka project di Vercel.
2. Masuk **Settings → Environment Variables**.
3. Isi **Key** dan **Value** seperti tabel di atas → klik **Save**.
4. **PENTING:** buka tab **Deployments** → klik menu **⋯** pada deployment
   terakhir → pilih **Redeploy**.
   > Environment variable baru hanya terbaca setelah redeploy.

---

## 8. Cara Pakai Aplikasi

1. Pilih tab **⚔️ MOBILE LEGENDS** atau **🔥 FREE FIRE**.
2. Masukkan **ID Pemain** (dan **Server ID** kalau MLBB).
3. Klik **🔍 CEK NICKNAME**.
4. Nickname asli akan muncul dari API.
5. Pilih salah satu **hadiah**.
6. Isi **🌍 Nickname Trioland** (manual).
7. Isi / ubah **🔗 Link Game Trioland**.
8. Cek **👀 Preview Pesan** — otomatis berubah setiap data berubah.
9. Klik **📨 KIRIM KE TELEGRAM** (atau **📋 COPY PESAN** untuk menyalin).
10. Pesan masuk ke Telegram Anda. Riwayat tersimpan di **📜 Riwayat Pengiriman**.

Tombol **🔄 RESET** menghapus ID, Server ID, nickname, hadiah, dan
nickname Trioland — tetapi **link game tetap disimpan**.

---

## 9. Sumber Data Nickname

Endpoint publik dari project **[ihsangan/valid](https://github.com/ihsangan/valid)**:

| Game            | Endpoint                        |
| --------------- | ------------------------------- |
| Mobile Legends  | `/api/nickname/ml?id=&server=`  |
| Free Fire       | `/api/nickname/ff?id=`          |

Dipanggil lewat server Next.js (`app/api/nickname/...`), bukan langsung
dari browser.

Aplikasi **tidak pernah** membuat nickname palsu:

- Kalau pemain tidak ada → pesan **"Pemain tidak ditemukan"**.
- Kalau API sedang bermasalah → pesan **"Tidak dapat terhubung ke server nickname"**.

Nickname **Trioland** selalu diisi manual dan tidak memakai API apa pun.

---

## 10. Catatan Keamanan

- `TELEGRAM_BOT_TOKEN` hanya dibaca di server, lewat
  `app/api/send-telegram/route.js` → `lib/telegram.js` (`process.env`).
- Token **tidak** ada di React component, HTML, JavaScript frontend,
  maupun localStorage.
- Pesan di-escape sebelum dikirim (`parse_mode=HTML`), jadi karakter
  `<`, `>`, dan `&` aman.
- Riwayat disimpan di **localStorage browser** (hanya di perangkat Anda).
