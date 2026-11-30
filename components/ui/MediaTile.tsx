import Image from "next/image";
import { cn } from "@/lib/cn";

interface MediaTileProps {
  src: string;
  alt: string;
  /** Intrinsic pixel size of the source image. */
  width: number;
  height: number;
  /** Responsive sizes attribute passed to next/image. */
  sizes: string;
  /** Aspect ratio classes for the tile box, e.g. "aspect-[4/3]". */
  aspectClass: string;
  /** Optional mono label overlay in the top-left corner. */
  overlayLabel?: string;
  priority?: boolean;
  className?: string;
}

export function MediaTile({
  src,
  alt,
  width,
  height,
  sizes,
  aspectClass,
  overlayLabel,
  priority = false,
  className,
}: MediaTileProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden border border-border bg-surface",
        aspectClass,
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-600 motion-safe:group-hover:scale-[1.02]"
      />
      {overlayLabel ? (
        <span className="type-label absolute left-3 top-3 text-subtle">
          {overlayLabel}
        </span>
      ) : null}
    </div>
  );
}
