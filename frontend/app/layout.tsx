import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BLOODLINK – Emergency Blood Donor Finder",
  description:
    "Connects patients and hospitals with nearby, available blood donors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
