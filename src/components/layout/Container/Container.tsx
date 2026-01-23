import { type HTMLAttributes, type ReactNode, forwardRef } from "react";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  padding?: boolean;
}

const sizeStyles = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-full",
};

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ children, size = "xl", padding = true, className = "", ...props }, ref) => {
    const paddingStyles = padding ? "px-4 sm:px-6 lg:px-8" : "";

    return (
      <div
        ref={ref}
        className={`mx-auto ${sizeStyles[size]} ${paddingStyles} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Container.displayName = "Container";
