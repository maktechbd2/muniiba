import type { ReactNode } from "react";
import { Public_Sans } from "next/font/google";

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
});

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return <div className={publicSans.variable}>{children}</div>;
}
