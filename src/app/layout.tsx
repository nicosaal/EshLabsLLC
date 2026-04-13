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
  title: "Esh Labs LLC — Software Development, Mobile Apps & AI Solutions",
  description:
    "Esh Labs LLC is a software company focused on building digital products, including mobile apps and AI-driven tools. We develop consumer technology products from concept to launch.",
  keywords: [
    "software development",
    "mobile app development",
    "AI software",
    "web development",
    "Esh Labs",
    "Wyoming software company",
  ],
  openGraph: {
    title: "Esh Labs LLC — Software Development, Mobile Apps & AI Solutions",
    description:
      "A software company focused on building digital products, including mobile apps and AI-driven tools.",
    url: "https://eshlabsllc.com",
    siteName: "Esh Labs LLC",
    type: "website",
    locale: "en_US",
  },
  metadataBase: new URL("https://eshlabsllc.com"),
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
