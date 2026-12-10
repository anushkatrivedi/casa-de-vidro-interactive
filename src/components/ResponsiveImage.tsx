import type { CSSProperties } from "react";
import { assetPath } from "@/lib/site";

const DEFAULT_WIDTHS = [480, 960, 1440, 2000];

type ResponsiveImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  widths?: number[];
  className?: string;
  style?: CSSProperties;
  fill?: boolean;
  priority?: boolean;
  draggable?: boolean;
};

function variantPath(src: string, width: number, extension: string) {
  const relative = src.replace(/^\/images\//, "");
  const slash = relative.lastIndexOf("/");
  const directory = relative.slice(0, slash);
  const filename = relative.slice(slash + 1);
  const dot = filename.lastIndexOf(".");
  const name = filename.slice(0, dot);

  return `/images/generated/${directory}/${name}-${width}w.${extension}`;
}

function sourceSet(src: string, widths: number[], extension: string) {
  return widths
    .map((width) => `${assetPath(variantPath(src, width, extension))} ${width}w`)
    .join(", ");
}

export function ResponsiveImage({
  src,
  alt,
  sizes = "100vw",
  widths = DEFAULT_WIDTHS,
  className,
  style,
  fill = false,
  priority = false,
  draggable,
}: ResponsiveImageProps) {
  const fallbackWidth = widths[widths.length - 1];
  const fillStyle = fill
    ? {
        position: "absolute" as const,
        inset: 0,
        width: "100%",
        height: "100%",
        ...style,
      }
    : style;

  return (
    <picture className={fill ? "absolute inset-0 block" : "contents"}>
      <source
        type="image/avif"
        srcSet={sourceSet(src, widths, "avif")}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={sourceSet(src, widths, "webp")}
        sizes={sizes}
      />
      <img
        src={assetPath(variantPath(src, fallbackWidth, "jpg"))}
        srcSet={sourceSet(src, widths, "jpg")}
        sizes={sizes}
        alt={alt}
        className={className}
        style={fillStyle}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        draggable={draggable}
      />
    </picture>
  );
}
