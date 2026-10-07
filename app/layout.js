import "./globals.css";

export const metadata = {
  title: "Game Reward Checker",
  description: "Tool pribadi untuk cek nickname dan mengirim pengumuman hadiah",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6d3af7",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
