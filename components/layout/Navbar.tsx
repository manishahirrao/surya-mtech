"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { useScrolled } from "@/lib/hooks";
import { fadeDown } from "@/lib/animations";

interface NavbarProps {
  onMobileMenuToggle: () => void;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

const Navbar: React.FC<NavbarProps> = ({ onMobileMenuToggle }) => {
  const pathname = usePathname();
  const isScrolled = useScrolled(50);

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={fadeDown}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-12 h-12 flex-shrink-0">
              <Image
                src="/logo.png"
                alt="Suryamtech Engineering Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <div className="text-lg font-bold text-charcoal font-poppins">
                Suryamtech
              </div>
              <div className="text-xs text-steel-gray">Engineering</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative group"
                >
                  <span
                    className={cn(
                      "text-sm font-medium transition-colors duration-200",
                      isActive
                        ? "text-solar-orange"
                        : "text-charcoal hover:text-solar-orange"
                    )}
                  >
                    {link.label}
                  </span>
                  {/* Active indicator / hover underline */}
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-solar-orange"
                    initial={false}
                    animate={{
                      scaleX: isActive ? 1 : 0,
                    }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                    style={{ originX: 0 }}
                  />
                </Link>
              );
            })}
          </div>

          {/* CTA Button & Mobile Menu */}
          <div className="flex items-center gap-4">
            {/* Phone CTA Button */}
            <Link
              href="tel:+919644393777"
              className={cn(
                "hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full",
                "bg-gradient-to-r from-solar-orange to-orange-500 text-white",
                "font-medium text-sm transition-all duration-150",
                "hover:shadow-lg hover:scale-105"
              )}
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={onMobileMenuToggle}
              className="md:hidden p-2 rounded-lg hover:bg-cloud-white transition-colors"
              aria-label="Toggle mobile menu"
            >
              <Menu className="w-6 h-6 text-charcoal" />
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
