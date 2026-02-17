import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apex Vision — Business Automation Through Text",
  description:
    "Automate customer responses, scheduling, reminders, and follow-ups — all through text messaging. Deploy in 24 hours.",
  keywords: ["business automation", "text automation", "service business", "automated scheduling"],
  openGraph: {
    title: "Apex Vision — Business Automation Through Text",
    description:
      "Automate customer responses, scheduling, and follow-ups through text. Deploy in 24 hours.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
