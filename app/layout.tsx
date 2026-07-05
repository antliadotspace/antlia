import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Toaster } from "sonner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Antlia — The civic action layer for election integrity",
    template: "%s · Antlia",
  },
  description:
    "Antlia helps citizens create election-integrity letters, public-records requests, and official inquiry emails in minutes. An independent civic technology project by Mr. Shiloh Marx. Not a government website.",
  keywords: [
    "civic action",
    "election transparency",
    "public records request",
    "voter-roll maintenance",
    "civic technology",
  ],
  authors: [{ name: "Shiloh Marx" }],
  openGraph: {
    title: "Antlia — The civic action layer for election integrity",
    description:
      "Turn concern into source-backed action. Independent civic technology project by Mr. Shiloh Marx.",
    type: "website",
  },
  // Orynth site-ownership verification
  other: {
    "ory-verify": "orynth-dac2fd9789c84c6093d17c9c40859153",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen bg-background font-sans">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#0f2547",
              color: "#f7f3ea",
              border: "1px solid rgba(183,144,47,0.4)",
            },
          }}
        />
      </body>
    </html>
  );
}
