import Image from "next/image";
import Link from "next/link";
import { AUTH_ASSETS, AUTH_ROUTES, LOGIN_COPY } from "../constants";

export function BrandLogo() {
  return (
    <Link
      href={AUTH_ROUTES.HOME}
      aria-label={LOGIN_COPY.HOME_ARIA}
      className="relative block h-[56.42px] w-[200px] shrink-0 cursor-pointer overflow-clip rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563]/40"
    >
      <div className="absolute inset-[9.5%_5.95%_32.48%_5.31%]">
        <Image
          src={AUTH_ASSETS.BRAND_WORDMARK.SRC}
          alt=""
          width={AUTH_ASSETS.BRAND_WORDMARK.WIDTH}
          height={AUTH_ASSETS.BRAND_WORDMARK.HEIGHT}
          unoptimized
          priority
          className="block h-full w-full max-w-none"
        />
      </div>
      <div className="absolute inset-[89.2%_2.87%_9.62%_2.24%]">
        <Image
          src={AUTH_ASSETS.BRAND_RULES.SRC}
          alt=""
          width={AUTH_ASSETS.BRAND_RULES.WIDTH}
          height={AUTH_ASSETS.BRAND_RULES.HEIGHT}
          unoptimized
          priority
          className="block h-full w-full max-w-none"
        />
      </div>
      <div className="absolute inset-[82.92%_10.6%_2.99%_10.14%]">
        <Image
          src={AUTH_ASSETS.BRAND_TAGLINE.SRC}
          alt=""
          width={AUTH_ASSETS.BRAND_TAGLINE.WIDTH}
          height={AUTH_ASSETS.BRAND_TAGLINE.HEIGHT}
          unoptimized
          priority
          className="block h-full w-full max-w-none"
        />
      </div>
    </Link>
  );
}
