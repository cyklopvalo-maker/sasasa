import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const heading = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], variable: "--font-heading", display: "swap" });
const body = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://jul-szczepanski.pl"),
  title: "Jul&Szczepański Hair Concept | Fryzjer Warszawa Bemowo",
  description: "Kameralny salon fryzjerski na warszawskim Bemowie. Koloryzacje, blond, Air Touch, sombre, balejaż i strzyżenia. Umów wizytę online.",
  alternates: { canonical: "/" },
  openGraph: { title: "Jul&Szczepański Hair Concept", description: "Piękne włosy zaczynają się od dobrej konsultacji.", url: "/", locale: "pl_PL", type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Jul&Szczepański Hair Concept" }] },
  icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f3efe8", colorScheme: "light", userScalable: true };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pl" className="bg-background"><body className={`${heading.variable} ${body.variable}`}>{children}</body></html>;
}
