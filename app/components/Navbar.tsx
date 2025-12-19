"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import logo_name from "@/public/logo_name.png";
import logo_icon from "@/public/logo_icon.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 120);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 50;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="w-full flex justify-center">
      <nav
        className={`
          fixed z-50 flex items-center justify-between 
          px-4 py-2 rounded-3xl transition-all duration-500 
          ${
            scrolled
              ? "w-11/12 md:w-9/12 mt-4 bg-white/60 backdrop-blur-xl border shadow-lg"
              : "w-11/12 md:w-10/12 mt-1 bg-transparent shadow-none"
          }
        `}
      >
        {/* Logo */}
        <div 
          className="flex items-center gap-2 hover:cursor-pointer"
          onClick={() => window.location.href = "/"}
        >
          <Image src={logo_icon} alt="Logo Icon" width={40} height={60} className="w-8 h-auto md:w-10" />
          <Image src={logo_name} alt="Logo Name" width={120} height={120} className="w-20 h-auto md:w-28" />
        </div>

        {/* Desktop Menu items */}
        <ul className="hidden md:flex gap-8 text-foreground/80 font-medium">
          <li 
            className="cursor-pointer hover:text-primary transition"
            onClick={() => scrollToSection('hero')}
          >
            Home
          </li>
          <li 
            className="cursor-pointer hover:text-primary transition"
            onClick={() => scrollToSection('about')}
          >
            About
          </li>
          <li 
            className="cursor-pointer hover:text-primary transition"
            onClick={() => scrollToSection('features')}
          >
            Features
          </li>
          <li 
            className="cursor-pointer hover:text-primary transition"
            onClick={() => scrollToSection('contact')}
          >
            Contact
          </li>
        </ul>

        {/* Desktop CTA Buttons */}
        <div className="hidden md:flex gap-4">
          <Link
            href="/login"
            className="flex items-center gap-2 px-4 py-2 border rounded-xl border-primary text-primary hover:bg-primary hover:text-white hover:cursor-pointer transition"
          >
            Sign In
          </Link>
          <Link
            href="/signup"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white hover:bg-primary/90 hover:cursor-pointer transition"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span 
            className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
              mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span 
            className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
              mobileMenuOpen ? 'opacity-0' : ''
            }`}
          />
          <span 
            className={`block w-6 h-0.5 bg-foreground transition-all duration-300 ${
              mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`
          md:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300
          ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
        `}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <div
        className={`
          md:hidden fixed top-0 right-0 h-full w-64 bg-white z-40 shadow-2xl
          transform transition-transform duration-300 ease-in-out
          ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full pt-20 px-6">
          {/* Mobile Menu Items */}
          <ul className="flex flex-col gap-6 text-foreground/80 font-medium mb-8">
            <li 
              className="cursor-pointer hover:text-primary transition py-2 border-b"
              onClick={() => scrollToSection('hero')}
            >
              Home
            </li>
            <li 
              className="cursor-pointer hover:text-primary transition py-2 border-b"
              onClick={() => scrollToSection('about')}
            >
              About
            </li>
            <li 
              className="cursor-pointer hover:text-primary transition py-2 border-b"
              onClick={() => scrollToSection('features')}
            >
              Features
            </li>
            <li 
              className="cursor-pointer hover:text-primary transition py-2 border-b"
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </li>
          </ul>

          {/* Mobile CTA Buttons */}
          <div className="flex flex-col gap-4">
            <Link
              href="/login"
              className="text-center px-4 py-3 border rounded-xl border-primary text-primary hover:bg-primary hover:text-white transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign In
            </Link>
            <Link
              href="/signup"
              className="text-center px-4 py-3 rounded-xl bg-primary text-white hover:bg-primary/90 transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;