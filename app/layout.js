import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Bangladesh Weather App",
  description: "Weather App built with Next.js and OpenWeatherMap API",
};



export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-100 text-white text-xl font-bold`}>
        <header className="p-4 bg-gray-800 text-white text-center text-xl font-bold">
         Bangladesh Weather App
        </header>
        <main className="container mx-auto p-6">{children}</main>
        <footer className="p-4 bg-gray-800 text-white text-center">
          © 2025 SoftNovaIT
        </footer>
      </body>
    </html>
  );
}
