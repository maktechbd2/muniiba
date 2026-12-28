import type { Metadata } from "next";
import { FAVOURITES_SEO, FavouritesPage } from "@/modules/favourites";

export const metadata: Metadata = {
  title: FAVOURITES_SEO.TITLE,
  description: FAVOURITES_SEO.DESCRIPTION,
};

export default function FavouritesRoutePage() {
  return <FavouritesPage />;
}
