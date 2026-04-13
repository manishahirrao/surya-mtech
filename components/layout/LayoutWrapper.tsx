"use client";

import React, { useState } from "react";
import Navbar from "./Navbar";
import MobileMenu from "./MobileMenu";
import Footer from "./Footer";
import FloatingCTA from "./FloatingCTA";

interface LayoutWrapperProps {
  children: React.ReactNode;
}

const LayoutWrapper: React.FC<LayoutWrapperProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="overflow-x-hidden w-full">
      <Navbar onMobileMenuToggle={handleMobileMenuToggle} />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={handleMobileMenuClose} />
      <main className="min-h-screen pt-20 w-full overflow-x-hidden">{children}</main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};

export default LayoutWrapper;
