import type { ReactNode } from "react";
import { Fraunces, Inter, Manrope, Story_Script } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-inter",
});

const storyScript = Story_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-story-script",
  adjustFontFallback: false,
});

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${fraunces.variable} ${manrope.variable} ${inter.variable} ${storyScript.variable} font-[family-name:var(--font-manrope)] antialiased`}
    >
      {children}
    </div>
  );
}
