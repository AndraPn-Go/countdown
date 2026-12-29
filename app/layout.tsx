import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { CountdownProvider } from "@/components/countdown-context";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Countdown | ID//COUNTDOWN",
    template: "%s | ID//COUNTDOWN",
  },
  description:
    "Countdown Tahun Baru waktu Indonesia (WIB, WITA, WIT) bertema 3D Neon",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-mono">
        <CountdownProvider>
          <div className="neon-stage flex min-h-screen flex-1 flex-col">
            <div className="neon-grid-wrapper" aria-hidden="true">
              <div className="neon-grid-floor" />
            </div>
            <Navbar />
            <main className="relative z-10 flex-1">{children}</main>
            <Footer />
          </div>
        </CountdownProvider>
      </body>
    </html>
  );
}
