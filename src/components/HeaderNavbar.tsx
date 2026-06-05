import React, { useState, useEffect } from "react";
import { Brain, Menu, X } from "lucide-react";

interface HeaderNavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function HeaderNavbar({ activeSection, setActiveSection }: HeaderNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Beranda", href: "#beranda", id: "beranda" },
    { name: "Psikologi", href: "#psikologi", id: "psikologi" },
    { name: "Gangguan Mental", href: "#gangguan", id: "gangguan" },
    { name: "Teknik Relaksasi", href: "#relaksasi", id: "relaksasi" },
    { name: "Quiz", href: "#quiz", id: "quiz" },
    { name: "Tentang", href: "#tentang", id: "tentang" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    setActiveSection(id);
    const targetElement = document.getElementById(id);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80, // Adjust offset for sticky header
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#F8F6F1]/85 shadow-sm backdrop-blur-xl border-b border-[#EDE8DF]"
          : "bg-transparent"
      }`}
      id="main-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a
              href="#beranda"
              onClick={(e) => handleLinkClick(e, "beranda")}
              className="flex items-center gap-2 text-xl font-serif font-bold text-[#5A7A6A] hover:text-[#7C9E8F] transition-colors"
              id="navbar-logo"
            >
              <Brain className="w-7 h-7 text-[#7C9E8F] animate-pulse" />
              <span>MindSpace ID</span>
            </a>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8" id="desktop-navbar-links">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`relative text-sm font-medium transition-colors duration-200 py-2 ${
                    isActive ? "text-[#5A7A6A] font-semibold" : "text-[#636E72] hover:text-[#5A7A6A]"
                  }`}
                >
                  {link.name}
                  {/* Underline Indicator Animation */}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7C9E8F] rounded-full transition-transform duration-300 origin-center" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="text-[#636E72] hover:text-[#5A7A6A] focus:outline-none p-2"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
              id="hamburger-btn"
            >
              <span className="sr-only">Buka Menu</span>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 shadow-inner bg-[#F8F6F1] border-b border-[#EDE8DF] ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
        id="mobile-menu"
      >
        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[#7C9E8F]/15 text-[#5A7A6A] font-semibold border-l-4 border-[#7C9E8F]"
                    : "text-[#636E72] hover:bg-[#EDE8DF]/50 hover:text-[#5A7A6A]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
