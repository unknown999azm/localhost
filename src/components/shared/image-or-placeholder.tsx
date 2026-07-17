import Image from "next/image";
import { cn } from "@/lib/utils";
import { DynamicIcon } from "./dynamic-icon";

interface ImageOrPlaceholderProps {
  src?: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
  icon?: string;
}

/**
 * Drop-in replacement for next/image that degrades gracefully to a muted
 * icon placeholder whenever `src` is empty/undefined — image fields across
 * the mock data are optional so content can be edited freely without a
 * missing picture ever crashing the page.
 */
export function ImageOrPlaceholder({
  src,
  alt,
  fill,
  width,
  height,
  sizes,
  priority,
  className,
  icon = "ImageOff",
}: ImageOrPlaceholderProps) {
  if (!src) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-muted text-muted-foreground/40",
          fill && "absolute inset-0",
          className,
        )}
        style={!fill ? { width, height } : undefined}
      >
        <DynamicIcon name={icon} className="size-8" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
