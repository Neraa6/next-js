import type { Metadata } from "next";
import Navbar from "././components/Navbar";
import Footer from "././components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Next.js Website",
  description: "Website lengkap dengan Next.js, Tailwind, dan TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-50 text-gray-800">
        <Navbar />
        <main className="min-h-screen px-6 py-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
