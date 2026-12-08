import Image from "next/image";

interface BrandWordmarkProps {
  size?: "sm" | "md";
  preload?: boolean;
}

export function BrandWordmark({
  size = "md",
  preload = false,
}: BrandWordmarkProps) {
  const heightClass = size === "sm" ? "h-7 w-auto" : "h-8 sm:h-9 w-auto";

  return (
    <Image
      src="/miul Logo Maroon.svg"
      alt="miul"
      width={110}
      height={36}
      preload={preload}
      className={heightClass}
    />
  );
}
