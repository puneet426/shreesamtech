import Image from "next/image";
import { ICON_NAME_TO_CATEGORY_ART } from "@/lib/art";
import type { IconName } from "@/lib/services";

export function ServiceIcon({
  name,
  className = "h-8 w-8",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <Image
      src={ICON_NAME_TO_CATEGORY_ART[name]}
      alt=""
      width={48}
      height={48}
      className={`object-contain ${className}`}
    />
  );
}
