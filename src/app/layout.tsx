import type { Metadata } from "next";
import { Galada, Inter, Oswald } from "next/font/google";
import "./globals.css";

import { Toaster } from "sonner";
import { GoogleAnalytics } from "@next/third-parties/google";

const inter = Inter({ subsets: ["latin"] });

import dotenv from "dotenv";

import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { cn } from "@/lib/utils";
import { site } from "@/src/data/site";
import { ThemeProvider } from "../components/providers/theme-provider";
dotenv.config();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const galada = Galada({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-galada",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <GoogleAnalytics gaId="G-M20LMND8BX" />
      <body
        className={cn(inter.className, galada.variable, oswald.variable, {
          "debug-screens": process.env.NODE_ENV === "development",
        })}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Toaster position="bottom-right" />
          <Navbar />
          <main className="mt-[4rem]">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
