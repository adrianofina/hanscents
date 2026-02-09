import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hanscents – Exquisite Middle Eastern Perfumes",
  description:
    "Hanscents curates luxurious Middle Eastern fragrances with oud, amber, and floral signatures. Discover elegant scents for every occasion.",
  metadataBase: new URL("https://hanscents.example"), // update before production
  openGraph: {
    title: "Hanscents – Exquisite Middle Eastern Perfumes",
    description:
      "A luxurious perfume house specialising in rich Middle Eastern scents with modern elegance.",
    url: "https://hanscents.example",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased accent-gradient`}
      >
        <ThemeProvider>
          <Navbar />
          <main className="container-page py-10 md:py-16">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
