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
      <Image
        src={AUTH_ASSETS.BRAND_LOGO.SRC}
        alt="Labiso"
        fill
        unoptimized
        priority
        className="object-contain"
      />
    </Link>
  );
}
