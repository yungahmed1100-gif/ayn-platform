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
    default: "عين ع · Ayn: Learn Arabic you can use",
    template: "%s · عين Ayn",
  },
  description:
    "Learn Arabic you can understand, remember and use, with the Omani culture that goes with it. Short, real lessons for adults.",
  metadataBase: new URL("https://ayn.example"),
};

export const viewport: Viewport = {
  themeColor: "#171613",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning className={`${inter.variable} ${sourceSerif.variable} ${naskh.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          انتقل إلى المحتوى · Skip to content
        </a>
        <ProgressHydrator />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
