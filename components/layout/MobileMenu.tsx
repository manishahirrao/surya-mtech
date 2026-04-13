"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { slideInRight, backdropFade } from "@/lib/animations";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={backdropFade}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 md:hidden"
          />

          {/* Menu Panel */}
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={slideInRight}
            className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl z-50 md:hidden"
          >
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-silver-line">
                <Link href="/" onClick={onClose} className="flex items-center gap-2">
                  <div className="relative w-10 h-10 flex-shrink-0">
                    <Image
                      src="/logo.png"
                      alt="Suryamtech Engineering Logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-charcoal font-poppins">
                      Suryamtech
                    </div>
                    <div className="text-xs text-steel-gray">Engineering</div>
                  </div>
                </Link>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-cloud-white transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6 text-charcoal" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 overflow-y-auto py-6">
                <ul className="space-y-2 px-4">
                  {navLinks.map((link, index) => {
                    const isActive = pathname === link.href;
                    return (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          href={link.href}
                          onClick={onClose}
                          className={cn(
                            "block px-4 py-3 rounded-xl font-medium transition-all duration-200",
                            isActive
                              ? "bg-solar-orange/10 text-solar-orange border-l-4 border-solar-orange"
                              : "text-charcoal hover:bg-cloud-white hover:text-solar-orange"
                          )}
                        >
                          {link.label}
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              {/* Footer CTA */}
              <div className="p-6 border-t border-silver-line space-y-3">
                <Link
                  href="tel:+919644393777"
                  onClick={onClose}
                  className="flex items-center justify-center gap-2 w-full px-6 py-3 rounded-full bg-gradient-to-r from-solar-orange to-orange-500 text-white font-medium transition-all duration-150 hover:shadow-lg"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </Link>
                <div className="text-center text-xs text-steel-gray">
                  +91 9644393777
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
