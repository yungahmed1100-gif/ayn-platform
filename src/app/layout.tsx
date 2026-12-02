import type { Metadata, Viewport } from "next";
import { Inter, Noto_Naskh_Arabic, Source_Serif_4 } from "next/font/google";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { ProgressHydrator } from "@/components/ui/ProgressHydrator";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
  style: ["normal", "italic"],
  preload: false,
});
const naskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-naskh",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ayn ع: Learn Arabic you can understand, remember and use",
    template: "%s · Ayn ع",
  },
  description:
    "A thoughtful, welcoming way for adults to learn Arabic through real language, real culture and small moments of confident use. From your first letters to intermediate conversations.",
  metadataBase: new URL("https://ayn.example"),
};

export const viewport: Viewport = {
  themeColor: "#171613",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${sourceSerif.variable} ${naskh.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ProgressHydrator />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
