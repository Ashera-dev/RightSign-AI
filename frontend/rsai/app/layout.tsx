import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "RightSign AI — Employment Contract Intelligence",
    template: "%s | RightSign AI",
  },
  description:
    "Understand employment contracts before you sign them. AI-powered risk analysis, clause explanations, contract Q&A, and negotiation guidance.",
  applicationName: "RightSign AI",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-teal/15 selection:text-navy">
        {children}
      </body>
    </html>
  );
}
