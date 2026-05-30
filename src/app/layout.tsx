import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Anoop Kumar H | Full Stack Web Developer Portfolio",
  description: "Anoop Kumar H is a professional Full Stack Web Developer specializing in building modern, fast, and responsive web applications with Next.js, Express, MongoDB, and TypeScript.",
  keywords: ["Anoop Kumar H", "Web Developer", "Full Stack Developer", "Next.js Developer", "React Developer", "Software Engineer Portfolio"],
  authors: [{ name: "Anoop Kumar H" }],
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-[#071826] text-[#ededed] font-sans antialiased overflow-x-hidden selection:bg-[#FF6B4A] selection:text-white">
        {children}
      </body>
    </html>
  );
}

