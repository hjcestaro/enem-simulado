import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PrepMaster Quiz - Simulado ENEM",
  description:
    "Plataforma de simulados estilo ENEM com login, ranking e vídeos explicativos.",
  openGraph: {
    title: "PrepMaster Quiz - Simulado ENEM",
    description:
      "Plataforma de simulados estilo ENEM com login, ranking e vídeos explicativos.",
    url: "https://enem-simulado-two.vercel.app/",
    siteName: "PrepMaster Quiz",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Preview do PrepMaster Quiz",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
