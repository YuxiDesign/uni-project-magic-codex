import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import TopNav from "./components/TopNav";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Magic Codex",
  description: "Fame is nothing. Mastery is everything.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-[#0D180F] text-[#47D5A3] font-rosarivo flex flex-col min-h-screen">
        <TopNav />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
