"use client";

import React, { useState, useEffect } from "react";

interface NavLink {
  id: string;
  label: string;
  href: string;
  icon?: JSX.Element;
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Track scroll to highlight active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      // Check which section is in view
      const sections = [
        "home",
        "about",
        "menu",
        "promos",
        "seasonal",
        "gallery",
        "testimonials",
        "location",
      ];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigationLinks: NavLink[] = [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "menu", label: "Menu", href: "#menu" },
    { id: "promos", label: "Promos", href: "#promos" },
    { id: "seasonal", label: "Seasonal", href: "#seasonal" },
    { id: "gallery", label: "Gallery", href: "#gallery" },
    { id: "testimonials", label: "Testimonials", href: "#testimonials" },
    { id: "location", label: "Location", href: "#location" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);

    const sectionId = href.replace("#", "");
    const element = document.getElementById(sectionId);

    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
        ? "backdrop-blur-lg bg-background/80 border-b border-white/10 shadow-lg"
        : "backdrop-blur-md bg-background/40"
        }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-linear-to-br from-amber-400 to-amber-600 rounded-lg flex items-center justify-center shadow-md">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M2,21V19H20V21H2M20,8V5H18V8H20M20,3A2,2 0 0,1 22,5V8A2,2 0 0,1 20,10H18V13A4,4 0 0,1 14,17H8A4,4 0 0,1 4,13V3H20M16,5H6V13A2,2 0 0,0 8,15H14A2,2 0 0,0 16,13V5Z" />
              </svg>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-lg bg-linear-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent">
                Nyhavn
              </h1>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-1">
            {navigationLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${activeSection === link.id
                  ? "text-amber-400 bg-white/10"
                  : "text-black-300 hover:text-black hover:bg-black/5"
                  }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="#menu"
              onClick={(e) => handleNavClick(e, "#menu")}
              className="hidden sm:inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-linear-to-r from-amber-500 to-amber-600 text-white font-semibold text-sm hover:shadow-lg hover:shadow-amber-500/30 transform hover:scale-105 transition-all duration-200"
            >
              <span>Order Now</span>
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>

            {/* Mobile Menu Button */}
            <button
              aria-label={isOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-white hover:bg-white/10 transition-colors"
            >
              <svg
                className={`w-6 h-6 transition-transform duration-300 ${isOpen ? "rotate-45" : ""
                  }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-300 ease-out overflow-hidden border-t border-white/10 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <div className="px-4 py-4 space-y-2 bg-linear-to-b from-background/50 to-background/20">
            {navigationLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-4 py-3 rounded-lg font-medium transition-all duration-200 ${activeSection === link.id
                  ? "text-amber-400 bg-white/10"
                  : "text-gray-300 hover:text-white hover:bg-white/5"
                  }`}
              >
                {link.label}
              </a>
            ))}

            {/* Mobile CTA Button */}
            <a
              href="#menu"
              onClick={(e) => handleNavClick(e, "#menu")}
              className="block mt-4 px-4 py-3 rounded-lg bg-linear-to-r from-amber-500 to-amber-600 text-white font-semibold text-center hover:shadow-lg hover:shadow-amber-500/30 transition-all duration-200"
            >
              Order Now
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
