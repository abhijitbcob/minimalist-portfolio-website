import { Public_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const headingFont = localFont({
  src: [
    { path: "./fonts/IbarraRealNova-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/IbarraRealNova-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-ibarra",
  display: "swap",
});

const bodyFont = Public_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-public-sans",
  display: "swap",
});

export const metadata = {
  title: "Alex Spencer | Front-end developer",
  description: "A portfolio of accessible, responsive websites by Alex Spencer.",
  icons: { icon: "/images/favicon-32x32.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={[headingFont.variable, bodyFont.variable].join(" ")}>
      <body>{children}</body>
    </html>
  );
}
