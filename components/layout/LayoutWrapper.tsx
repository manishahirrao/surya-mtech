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
    <>
      <Navbar onMobileMenuToggle={handleMobileMenuToggle} />
      <MobileMenu isOpen={isMobileMenuOpen} onClose={handleMobileMenuClose} />
      <main className="min-h-screen pt-20">{children}</main>
      <Footer />
      <FloatingCTA />
    </>
  );
};

export default LayoutWrapper;
