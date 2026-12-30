import Image from "next/image";
import {
  SELLER_GUIDELINES_ASSETS,
  SELLER_GUIDELINES_COPY,
  SELLER_GUIDELINES_IMAGE_SIZES,
} from "../constants";

export function HeroPhoto() {
  return (
    <div className="relative aspect-[713/700] w-full overflow-hidden rounded-[8px] bg-[#f0eded] shadow-[0_20px_25px_-5px_#0000001a,0_8px_10px_-6px_#0000001a] sm:max-lg:aspect-[4/3]">
      <Image
        src={SELLER_GUIDELINES_ASSETS.HERO}
        alt={SELLER_GUIDELINES_COPY.HERO_IMAGE_ALT}
        fill
        preload
        fetchPriority="high"
        unoptimized
        sizes={SELLER_GUIDELINES_IMAGE_SIZES.HERO}
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-[#0a1b13cc] via-[#0a1b1300] via-50% to-[#0a1b1300]"
      />
    </div>
  );
}
