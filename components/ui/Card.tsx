import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  shadow?: "sm" | "md" | "xl" | "2xl" | "none";
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className,
  shadow = "md",
  padding = "md",
  hover = false,
}) => {
  const shadowStyles = {
    none: "",
    sm: "shadow-sm",
    md: "shadow-md",
    xl: "shadow-xl",
    "2xl": "shadow-2xl",
  };

  const paddingStyles = {
    none: "",
    sm: "p-4",
    md: "p-6",
    lg: "p-8",
  };

  return (
    <div
      className={cn(
        "bg-white rounded-2xl border border-[#E2E8F0]",
        shadowStyles[shadow],
        paddingStyles[padding],
        hover && "transition-all duration-200 hover:shadow-xl hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;
