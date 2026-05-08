import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeBO STUDIO | Design - Build - Optimize",
  description:
    "DeBO STUDIO adalah mitra strategis dalam pengembangan website, sistem informasi, dan platform digital custom untuk pertumbuhan bisnis berkelanjutan."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
