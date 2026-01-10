import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Roshany Shanmuganathan | Full Stack Developer",
  description: "Personal portfolio of Roshany Shanmuganathan, a Full Stack Developer student based in Vavuniya, Sri Lanka.",
  keywords: ["Roshany Shanmuganathan", "Portfolio", "Full Stack Developer", "Vavuniya", "Sri Lanka", "Web Development", "Next.js", "React"],
  authors: [{ name: "Roshany Shanmuganathan" }],
  openGraph: {
    title: "Roshany Shanmuganathan | Full Stack Developer",
    description: "Personal portfolio of Roshany Shanmuganathan",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
