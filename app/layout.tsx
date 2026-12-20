import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Background from "@/components/Background";
import ClickSounds from "@/components/ClickSounds";
import { profile } from "@/content/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: profile.pitch,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-dvh font-sans text-[14px]">
        <Background />
        <ClickSounds />
        <Sidebar />
        <main className="relative z-10 px-4 pb-24 pt-20 sm:px-6 lg:ml-[220px] lg:px-8 lg:pt-5">
          <div className="mx-auto w-full max-w-3xl">{children}</div>
        </main>
      </body>
    </html>
  );
}
