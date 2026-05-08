import type { Metadata } from "next";
import { Instrument_Serif, Familjen_Grotesk } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const familjenGrotesk = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MTB Construction Services | Painting — Brampton & GTA",
  description:
    "Perfectionist painters serving Brampton and the GTA. Interior, exterior, basement, and full-home painting with meticulous attention to detail. MTB Construction Services.",
  openGraph: {
    title: "MTB Construction Services | Painting — Brampton & GTA",
    description:
      "The GTA's perfectionist painters — they find and fix every issue before you notice it. 5-star rated.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${familjenGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
