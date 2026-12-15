import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from '../../data/navigation';
import { useScroll } from '../../hooks/useScroll';
import { MobileMenu } from './MobileMenu';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrolled = useScroll(12);
  const location = useLocation();

  // Helper to determine if a nav item is active based on current URL path
  const isItemActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav-scrolled' : 'glass-nav'
        }`}
      >
        {/* Top specular glass highlight hairline */}
        <div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/95 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        {/* Subtle electric-blue bottom refraction hairline */}
        <div
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary-container/25 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="h-20 max-w-[1360px] mx-auto px-5 md:px-10 lg:px-20 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-primary-container rounded-xl p-1"
          >
            <div className="p-0.5 rounded-lg bg-white/80 border border-white/90 shadow-sm ring-1 ring-primary-container/10 group-hover:scale-105 transition-transform">
              <img
                src="/logo/iqonix-logo.jpg"
                alt="IQONIX LABS Logo"
                className="w-9 h-9 object-contain rounded-md"
              />
            </div>
            <div className="flex items-center">
              <span className="text-lg font-bold tracking-tight text-on-surface">IQONIX</span>
              <span className="text-lg font-bold tracking-tight text-primary-container ml-1">LABS</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary-container mb-1.5 ml-1 animate-pulse" />
            </div>
          </Link>

          {/* Desktop Navigation Links inside Frosted Glass Pill */}
          <nav
            className="hidden xl:flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/50 backdrop-blur-md border border-white/80 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_2px_12px_rgba(0,27,64,0.04)]"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-3.5 py-1.5 rounded-full text-nav-link whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? 'text-primary-container font-semibold'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-white/60 font-medium'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-white/95 to-[#eaf3ff]/90 border border-primary-container/20 shadow-[0_2px_10px_rgba(23,105,224,0.14),inset_0_1px_0_rgba(255,255,255,1)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Primary CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center h-10 px-5 rounded-full bg-gradient-to-b from-secondary-container to-primary-container text-white text-btn font-medium border border-white/25 hover:brightness-105 hover:-translate-y-0.5 transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_16px_rgba(23,105,224,0.28)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_22px_rgba(23,105,224,0.38)] active:scale-[0.98] gap-1.5 whitespace-nowrap"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden p-2.5 rounded-xl bg-white/60 backdrop-blur-md border border-white/80 text-on-surface-variant hover:text-on-surface hover:bg-white/85 shadow-sm transition-all"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slideout Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />
    </>
  );
};

export default Navbar;
