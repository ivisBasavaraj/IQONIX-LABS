import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import bgImage from '../../assets/images/bg.jpg';

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          const navHeight = 80;
          const targetPosition = el.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#f9f9ff] text-[#001b40]">
      {/* Fixed Subtle Website Background Image */}
      <div
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 bg-center bg-no-repeat bg-[length:88%_auto] sm:bg-[length:680px_auto] lg:bg-[length:880px_auto] opacity-[0.18] brightness-105 mix-blend-multiply"
          style={{ backgroundImage: `url(${bgImage})` }}
        />
      </div>

      <Navbar />
      <main className="relative z-10 flex-1 pt-20">{children}</main>
      <Footer />
    </div>
  );
};
