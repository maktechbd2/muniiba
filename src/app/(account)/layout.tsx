import type { ReactNode } from "react";
import {
  Fraunces,
  IBM_Plex_Sans,
  Inter,
  Manrope,
  Plus_Jakarta_Sans,
  Poppins,
  Public_Sans,
  Roboto,
} from "next/font/google";
import { DashboardShell } from "@/modules/user-dashboard";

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
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jakarta",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-public-sans",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-roboto",
});

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-plex",
});

const FONT_VARIABLES = [
  fraunces,
  manrope,
  inter,
  jakarta,
  poppins,
  publicSans,
  roboto,
  plex,
]
  .map((font) => font.variable)
  .join(" ");

export default function AccountLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${FONT_VARIABLES} font-[family-name:var(--font-manrope)] antialiased`}
    >
      <DashboardShell>{children}</DashboardShell>
    </div>
  );
}
