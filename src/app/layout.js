import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/nav/nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Foody",
  description: "Healthy Eating is an Important Part of Lifestyle",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased  bg-[#fff1e1] dark:bg-zinc-950 max-w-7xl mx-auto px-2 py-2 relative`}
    >
      <body className="min-h-full flex flex-col">

        <NavBar></NavBar>
        
        {children}
        </body>
    </html>
  );
}
