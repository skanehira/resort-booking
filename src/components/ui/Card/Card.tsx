import { type HTMLAttributes, type ReactNode, forwardRef } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: "default" | "elevated" | "outlined";
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
}

const variantStyles = {
  default: "bg-[var(--color-bg-white)] shadow-[var(--shadow-sm)]",
  elevated: "bg-[var(--color-bg-white)] shadow-[var(--shadow-lg)]",
  outlined: "bg-[var(--color-bg-white)] border border-[var(--color-border)]",
};

const paddingStyles = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    { children, variant = "default", padding = "md", hover = false, className = "", ...props },
    ref,
  ) => {
    const baseStyles = "rounded-[var(--radius-lg)] overflow-hidden";
    const hoverStyles = hover
      ? "card-hover transition-all duration-300 ease-out hover:shadow-[var(--shadow-xl)] hover:-translate-y-2 cursor-pointer"
      : "";

    return (
      <div
        ref={ref}
        className={`${baseStyles} ${variantStyles[variant]} ${paddingStyles[padding]} ${hoverStyles} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Card.displayName = "Card";

export interface CardImageProps extends HTMLAttributes<HTMLDivElement> {
  src: string;
  alt: string;
  aspectRatio?: "square" | "video" | "wide";
}

const aspectRatioStyles = {
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[3/2]",
};

export const CardImage = forwardRef<HTMLDivElement, CardImageProps>(
  ({ src, alt, aspectRatio = "video", className = "", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`relative overflow-hidden ${aspectRatioStyles[aspectRatio]} ${className}`}
        {...props}
      >
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover card-image-zoom"
        />
      </div>
    );
  },
);

CardImage.displayName = "CardImage";

export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ children, className = "", ...props }, ref) => {
    return (
      <div ref={ref} className={`p-4 ${className}`} {...props}>
        {children}
      </div>
    );
  },
);

CardContent.displayName = "CardContent";

export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  as?: "h2" | "h3" | "h4";
}

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ children, as: Component = "h3", className = "", ...props }, ref) => {
    return (
      <Component
        ref={ref}
        className={`font-serif text-xl text-[var(--color-text-primary)] mb-2 ${className}`}
        {...props}
      >
        {children}
      </Component>
    );
  },
);

CardTitle.displayName = "CardTitle";

export interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ children, className = "", ...props }, ref) => {
    return (
      <p
        ref={ref}
        className={`text-sm text-[var(--color-text-secondary)] line-clamp-2 ${className}`}
        {...props}
      >
        {children}
      </p>
    );
  },
);

CardDescription.displayName = "CardDescription";
