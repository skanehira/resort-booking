import type { HTMLAttributes } from "react";

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circular" | "rectangular" | "card";
  width?: string | number;
  height?: string | number;
  lines?: number;
}

export function Skeleton({
  variant = "rectangular",
  width,
  height,
  lines = 1,
  className = "",
  ...props
}: SkeletonProps) {
  const baseStyles = "skeleton rounded-[var(--radius-md)]";

  const getVariantStyles = () => {
    switch (variant) {
      case "text":
        return "h-4 rounded-[var(--radius-sm)]";
      case "circular":
        return "rounded-full";
      case "card":
        return "h-48";
      default:
        return "";
    }
  };

  const style = {
    width: typeof width === "number" ? `${width}px` : width,
    height: typeof height === "number" ? `${height}px` : height,
  };

  // テキストバリアントで複数行の場合
  if (variant === "text" && lines > 1) {
    return (
      <div className={`space-y-2 ${className}`} {...props}>
        {Array.from({ length: lines }).map((_, index) => (
          <div
            key={index}
            className={`${baseStyles} ${getVariantStyles()}`}
            style={{
              ...style,
              width: index === lines - 1 ? "70%" : style.width || "100%",
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`${baseStyles} ${getVariantStyles()} ${className}`} style={style} {...props} />
  );
}

// カード用スケルトン
export function SkeletonCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-[var(--color-bg-white)] rounded-[var(--radius-lg)] overflow-hidden ${className}`}
    >
      <Skeleton variant="card" />
      <div className="p-4 space-y-3">
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" lines={2} />
        <div className="flex justify-between items-center pt-2">
          <Skeleton variant="text" width="30%" />
          <Skeleton variant="text" width="20%" />
        </div>
      </div>
    </div>
  );
}

// 画像用スケルトン
export function SkeletonImage({
  aspectRatio = "video",
  className = "",
}: {
  aspectRatio?: "square" | "video" | "wide";
  className?: string;
}) {
  const aspectStyles = {
    square: "aspect-square",
    video: "aspect-video",
    wide: "aspect-[3/2]",
  };

  return (
    <div className={`${aspectStyles[aspectRatio]} ${className}`}>
      <Skeleton className="w-full h-full" />
    </div>
  );
}

// アバター用スケルトン
export function SkeletonAvatar({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeStyles = {
    sm: "w-8 h-8",
    md: "w-12 h-12",
    lg: "w-16 h-16",
  };

  return <Skeleton variant="circular" className={`${sizeStyles[size]} ${className}`} />;
}
