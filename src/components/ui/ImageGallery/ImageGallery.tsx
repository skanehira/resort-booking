import { useState } from "react";
import type { RoomImage } from "../../../types";
import { getAssetPath } from "../../../utils";

export interface ImageGalleryProps {
  images: RoomImage[];
  className?: string;
}

export function ImageGallery({ images, className = "" }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div
        className={`aspect-video bg-[var(--color-bg-cream)] flex items-center justify-center ${className}`}
      >
        <span className="text-[var(--color-text-muted)]">画像がありません</span>
      </div>
    );
  }

  const activeImage = images[activeIndex];

  return (
    <div className={className}>
      {/* メイン画像 */}
      <div className="relative aspect-video overflow-hidden rounded-[var(--radius-lg)] mb-4">
        <img
          src={getAssetPath(activeImage.url)}
          alt={activeImage.alt}
          className="w-full h-full object-cover"
        />

        {/* 前へ/次へボタン */}
        {images.length > 1 && (
          <>
            <button
              onClick={() => setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-colors"
              aria-label="前の画像"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={() => setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow-md transition-colors"
              aria-label="次の画像"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}

        {/* インジケーター */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === activeIndex ? "bg-white" : "bg-white/50"
                }`}
                aria-label={`画像 ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* サムネイル */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`flex-shrink-0 w-20 h-20 rounded-[var(--radius-md)] overflow-hidden transition-all ${
                index === activeIndex
                  ? "ring-2 ring-[var(--color-primary)]"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              <img
                src={getAssetPath(image.url)}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
