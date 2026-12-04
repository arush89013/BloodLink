import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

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
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased flex flex-col">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
          BLOODLINK only identifies potential donors. An authorized blood bank or
          medical professional must confirm blood-group compatibility before
          transfusion.
        </footer>
      </body>
    </html>
  );
}
