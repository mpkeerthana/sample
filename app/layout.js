import { DM_Sans, Young_Serif } from "next/font/google";
import "./globals.css";

const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata = {
  title: "Brass Tumbler Coffee House",
  description:
    "Single-origin espresso, slow-steeped cold brew, and warm cardamom pastries from our corner roastery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${youngSerif.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
