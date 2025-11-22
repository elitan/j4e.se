import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "j4e.se",
  description: "Personal website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="max-w-2xl mx-auto px-4 py-8">
        <Navigation />
        <main className="mt-8">
          {children}
        </main>
      </body>
    </html>
  );
}
