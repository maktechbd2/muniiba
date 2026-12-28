import type { Metadata } from "next";
import { LandingPage } from "@/modules/landing";

export const metadata: Metadata = {
  title: "Labiso — Give Modest Fashion a Second Life",
  description:
    "Discover unique pre-loved modest pieces and find something special for your wardrobe. Buy and sell abayas, dresses, diracs, hijabs, and more.",
};

export default function HomePage() {
  return <LandingPage />;
}
