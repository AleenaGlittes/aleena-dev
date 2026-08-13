import type { Metadata } from "next";
import {  Marcellus } from "next/font/google";
import "./globals.css";



const marcellus = Marcellus({
  variable: "--font-marcellus", 
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "ALEENA | Software Developer",
  description: "2+ years of experience building full stack and mobile applications.",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable}   h-full antialiased`}
    >
      <body className="min-h-full flex bg-black flex-col">{children}</body>
    </html>
  );
}
