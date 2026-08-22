import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import localFont from "next/font/local";


const BangersFont = localFont({
  src: "../app/fonts/Bangers.ttf",
  variable: "--font-Bangers",
});


const MouseMemoirs = localFont({
 src: "../app/fonts/MouseMemoirs-Regular.ttf",
 variable: "--font-MouseMemoirs",

})
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Burger fastfood",
  description: "showcasing animations and comic style design",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${BangersFont.variable} ${MouseMemoirs.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header/>
        {children}</body>
    </html>
  );
}
