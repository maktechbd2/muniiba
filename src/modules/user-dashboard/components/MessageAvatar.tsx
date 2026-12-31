import Image from "next/image";
import { cn } from "@/shared/utils/cn";
import { MESSAGES_SIZES } from "../messages-constants";

interface MessageAvatarProps {
  readonly src: string;
  readonly sizePx: number;
  readonly isOnline?: boolean;
}

export function MessageAvatar({
  src,
  sizePx,
  isOnline = false,
}: MessageAvatarProps) {
  return (
    <span className="relative inline-flex shrink-0">
      <Image
        src={src}
        alt=""
        width={sizePx}
        height={sizePx}
        className="rounded-full object-cover"
        style={{ width: sizePx, height: sizePx }}
      />
      {isOnline ? (
        <span
          aria-hidden
          className={cn(
            "absolute right-0 bottom-0 rounded-full border-2 border-white bg-[#63a92e]"
          )}
          style={{
            width: MESSAGES_SIZES.ONLINE_DOT_PX,
            height: MESSAGES_SIZES.ONLINE_DOT_PX,
          }}
        />
      ) : null}
    </span>
  );
}
