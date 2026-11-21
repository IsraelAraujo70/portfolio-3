"use client";

import Image from "next/image";

export function DesktopWallpaper({ contained = false }: { contained?: boolean }) {
  return (
    <div
      className={`${contained ? "absolute z-0" : "fixed -z-10"} inset-0 select-none pointer-events-none`}
    >
      <Image
        src="/wallpaper.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover scale-[1.01]"
        quality={55}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6, 15, 30, 0.34) 0%, rgba(7, 17, 32, 0.08) 22%, rgba(7, 17, 32, 0.12) 76%, rgba(5, 12, 24, 0.42) 100%)",
        }}
      />
    </div>
  );
}
