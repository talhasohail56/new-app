import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apex Vision — We Handle Your Customer Texts, Automatically",
  description:
    "We respond to your customers, book appointments, send reminders, and follow up — all through text. You don't lift a finger.",
  keywords: ["business automation", "text automation", "service business", "automated scheduling"],
  openGraph: {
    title: "Apex Vision — We Handle Your Customer Texts, Automatically",
    description:
      "We respond to your customers, book appointments, and follow up through text. You don't lift a finger.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
