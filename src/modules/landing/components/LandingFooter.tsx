import Image from "next/image";
import Link from "next/link";
import {
  FOOTER_COPY,
  HEADER_COPY,
  LANDING_ASSETS,
  LANDING_ICON_SIZES,
  LANDING_ROUTES,
} from "../constants";
import {
  FOOTER_COMPANY_LINKS,
  FOOTER_LEGAL_LINKS,
  FOOTER_SHOP_PRIMARY_LINKS,
  FOOTER_SHOP_SECONDARY_LINKS,
  FOOTER_SOCIAL_LINKS,
} from "../data";
import type { LandingFooterLink } from "../types";

function FooterLogo({
  onHomeClick,
}: {
  readonly onHomeClick?: () => void;
}) {
  return (
    <Link
      href={LANDING_ROUTES.HOME}
      aria-label={HEADER_COPY.HOME_ARIA}
      onClick={onHomeClick}
      className="relative block h-[46px] w-[182px] overflow-clip sm:h-[50.5px] sm:w-[200px]"
    >
      <span className="absolute inset-[6.6%_76.73%_6.59%_1.19%] block">
        <Image
          src={LANDING_ASSETS.FOOTER_LOGO_MARK}
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          className="object-contain"
        />
      </span>
      <span className="absolute inset-[26.18%_1.19%_23.58%_30.04%] block">
        <Image
          src={LANDING_ASSETS.FOOTER_LOGO_WORDMARK}
          alt={HEADER_COPY.BRAND_NAME}
          fill
          unoptimized
          className="object-contain"
        />
      </span>
    </Link>
  );
}

function FooterLinkList({
  links,
}: {
  readonly links: readonly LandingFooterLink[];
}) {
  return (
    <ul className="flex flex-col gap-[3px]">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            href={link.href}
            className="inline-flex cursor-pointer items-center rounded-[4px] py-[8px] pr-[20px] font-[family-name:var(--font-manrope)] text-[15px] font-medium leading-[1.5] text-[#f3efe4] transition-opacity duration-200 hover:opacity-75 xl:py-[10px] xl:text-[16px]"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export interface LandingFooterProps {
  readonly onHomeClick?: () => void;
}

export function LandingFooter({ onHomeClick }: LandingFooterProps) {
  return (
    <footer
      className="w-full bg-[#2f3d33] pt-[48px] pb-[40px] text-[#f3efe4] xl:pt-[60px] xl:pb-[52px]"
      data-node-id="156:32360"
    >
      <div className="mx-auto flex max-w-[1536px] flex-col gap-[40px] px-4 sm:px-6 xl:gap-[52px] xl:px-10 2xl:px-0">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col items-start gap-[18px] md:col-span-2 lg:col-span-5">
            <div className="flex flex-col items-start gap-[14px]">
              <FooterLogo onHomeClick={onHomeClick} />
              <p className="font-[family-name:var(--font-story-script)] text-[22px] leading-[1.4] text-[#f3efe4] xl:text-[24px] xl:leading-[36px]">
                {FOOTER_COPY.TAGLINE}
              </p>
            </div>

            <p className="max-w-[540px] font-[family-name:var(--font-manrope)] text-[16px] font-normal leading-[1.6] text-[#f3efe4] sm:text-[18px] xl:text-[22px] xl:leading-[34px]">
              {FOOTER_COPY.DESCRIPTION}
            </p>

            <div className="flex items-center gap-[12px] pt-2">
              {FOOTER_SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-[32px] items-center justify-center rounded-full transition-transform duration-200 hover:scale-110 hover:opacity-85"
                >
                  <Image
                    src={social.iconSrc}
                    alt=""
                    aria-hidden="true"
                    width={LANDING_ICON_SIZES.SOCIAL}
                    height={LANDING_ICON_SIZES.SOCIAL}
                    unoptimized
                    className="size-[26px]"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[12px] lg:col-span-3">
            <h3 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold leading-[32px] text-[#f3efe4] xl:text-[24px]">
              {FOOTER_COPY.SHOP_HEADING}
            </h3>
            <div className="grid grid-cols-2 gap-x-6 sm:gap-x-10">
              <FooterLinkList links={FOOTER_SHOP_PRIMARY_LINKS} />
              <FooterLinkList links={FOOTER_SHOP_SECONDARY_LINKS} />
            </div>
          </div>

          <div className="flex flex-col gap-[12px] lg:col-span-2">
            <h3 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold leading-[32px] text-[#f3efe4] xl:text-[24px]">
              {FOOTER_COPY.COMPANY_HEADING}
            </h3>
            <FooterLinkList links={FOOTER_COMPANY_LINKS} />
          </div>

          <div className="flex flex-col gap-[12px] lg:col-span-2">
            <h3 className="font-[family-name:var(--font-manrope)] text-[20px] font-bold leading-[32px] text-[#f3efe4] xl:text-[24px]">
              {FOOTER_COPY.LEGAL_HEADING}
            </h3>
            <FooterLinkList links={FOOTER_LEGAL_LINKS} />
          </div>
        </div>

        <div className="flex flex-col gap-[20px] border-t border-[#93a396]/40 pt-[20px]">
          <p className="font-[family-name:var(--font-manrope)] text-[15px] font-normal leading-[1.6] text-[#f3efe4] sm:text-[17px] xl:text-[20px] xl:leading-[32px]">
            {FOOTER_COPY.COPYRIGHT}
          </p>
        </div>
      </div>
    </footer>
  );
}
