import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AUTH_ROUTES, LOGIN_COPY } from "../constants";

export function BackToHomeLink() {
  return (
    <Link
      href={AUTH_ROUTES.HOME}
      className="group flex cursor-pointer items-center gap-1.5 self-center rounded-sm px-2 py-1 text-[14px] font-medium leading-[20px] text-[#465c4b] transition-colors hover:text-[#2f3d33] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e7563]/40"
    >
      <ArrowLeft
        aria-hidden="true"
        strokeWidth={1.75}
        className="size-[16px] shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5"
      />
      {LOGIN_COPY.BACK_TO_HOME}
    </Link>
  );
}
