import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps {
  variant?: "orange" | "blue" | "green" | "default";
  children: React.ReactNode;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ 
  variant = "default", 
  children, 
  className 
}) => {
  const variantStyles = {
    orange: "bg-[#E8670A]/10 text-[#E8670A] border-[#E8670A]/20",
    blue: "bg-[#1B3D8F]/10 text-[#1B3D8F] border-[#1B3D8F]/20",
    green: "bg-[#4CAF50]/10 text-[#4CAF50] border-[#4CAF50]/20",
    default: "bg-[#F8FAFF] text-[#6B7280] border-[#E2E8F0]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
};

export default Badge;
