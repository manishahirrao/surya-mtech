"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ButtonProps {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "whatsapp";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      icon,
      href,
      onClick,
      children,
      className,
      type = "button",
      disabled = false,
      ...props
    },
    ref
  ) => {
    // Base styles
    const baseStyles = "inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

    // Variant styles
    const variantStyles = {
      primary: "bg-gradient-to-r from-[#E8670A] to-[#ff8534] text-white hover:shadow-lg focus:ring-[#E8670A]",
      secondary: "bg-[#1B3D8F] text-white hover:bg-[#0D2259] focus:ring-[#1B3D8F]",
      outline: "border-2 border-[#E8670A] text-[#E8670A] hover:bg-[#E8670A] hover:text-white focus:ring-[#E8670A]",
      ghost: "text-[#1A1A2E] hover:bg-[#F8FAFF] focus:ring-[#E8670A]",
      whatsapp: "bg-[#25D366] text-white hover:bg-[#20BA5A] focus:ring-[#25D366]",
    };

    // Size styles
    const sizeStyles = {
      sm: "px-4 py-2 text-sm rounded-full",
      md: "px-6 py-3 text-base rounded-full",
      lg: "px-8 py-4 text-lg rounded-full",
    };

    const buttonClasses = cn(
      baseStyles,
      variantStyles[variant],
      sizeStyles[size],
      className
    );

    const content = (
      <>
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" role="status" aria-label="Loading" />
        ) : (
          icon && <span className="inline-flex">{icon}</span>
        )}
        {!loading && children}
      </>
    );

    // If href is provided, render as Link
    if (href && !disabled && !loading) {
      return (
        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
          <Link
            href={href}
            className={buttonClasses}
            ref={ref as React.Ref<HTMLAnchorElement>}
            {...props}
          >
            {content}
          </Link>
        </motion.div>
      );
    }

    // Otherwise, render as button
    return (
      <motion.button
        type={type}
        onClick={onClick}
        disabled={disabled || loading}
        className={buttonClasses}
        ref={ref as React.Ref<HTMLButtonElement>}
        whileHover={!disabled && !loading ? { scale: 1.04 } : {}}
        whileTap={!disabled && !loading ? { scale: 0.98 } : {}}
        {...props}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export default Button;
