import type { Metadata } from "next";
import { Outfit, Tajawal } from "next/font/google";
import { REVEAL_BOOT_SCRIPT } from "@/components/landing/reveal";
import "@/styles/tokens.css";
import "./globals.css";

// Only the Arabic files are preloaded; Latin («YallaGo! One») still loads, on demand
const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800", "900"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const TITLE = "شهر مجاني من YallaGo! One — هديتك بانتظارك";
const DESCRIPTION =
  "شهرٌ كامل من YallaGo! One على حسابنا: خصم 10% على 10 مشاوير تكسي، و10 توصيلات مجانية لطعامك ومثلها لبقالتك. حمّل التطبيق وفعّل هديتك خلال دقيقة، بلا أي دفع.";

export const metadata: Metadata = {
  // The page is served from the main site's domain; makes the share image URL absolute
  metadataBase: new URL("https://yallago.net"),
  title: TITLE,
  description: DESCRIPTION,
  // Shown when the link is shared, e.g. back on WhatsApp
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    locale: "ar_SY",
    type: "website",
  },
  // The image is src/app/opengraph-image.jpg; Next adds it as og:image and twitter:image
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The boot script adds a class to <html> before hydration
    <html lang="ar" dir="rtl" data-theme="yallago-light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_BOOT_SCRIPT }} />
      </head>
      <body className={`${tajawal.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  );
}
