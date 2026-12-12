import type { Metadata, Viewport } from "next";
import { Unbounded, Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";

const display = Unbounded({ variable: "--font-display", subsets: ["latin"], weight: ["500", "700", "800"] });
const head = Space_Grotesk({ variable: "--font-head", subsets: ["latin"], weight: ["500", "600", "700"] });
const body = Manrope({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "Saptarshi Sau | Developer and LLM agents researcher",
  description:
    "Portfolio of Saptarshi Sau: IT undergrad at Jadavpur University, full-stack developer, LLM agents research intern and LeetCode Knight.",
  openGraph: {
    title: "Saptarshi Sau",
    description: "Full-stack developer, LLM agents researcher, LeetCode Knight.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#040818", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
