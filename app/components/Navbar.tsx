"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import logo_name from "@/public/logo_name.png";
import logo_icon from "@/public/logo_icon.png";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 150);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full flex justify-center">
      <nav
        className={`
          fixed z-50 flex items-center justify-between 
          px-4 py-2 rounded-3xl transition-all duration-500 
          ${
            scrolled
              ? "w-8/12 mt-4 bg-white/60 backdrop-blur-xl border shadow-lg"
              : "w-10/12 mt-1 bg-transparent shadow-none"
          }
        `}
      >

        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src={logo_icon} alt="Logo Icon" width={40} height={60} />
          <Image src={logo_name} alt="Logo Name" width={120} height={120} />
        </div>

        {/* Menu items */}
        <ul className="hidden md:flex gap-8 text-foreground/80 font-medium">
          <li className="cursor-pointer hover:text-primary transition">Home</li>
          <li className="cursor-pointer hover:text-primary transition">About</li>
          <li className="cursor-pointer hover:text-primary transition">Features</li>
          <li className="cursor-pointer hover:text-primary transition">Contact</li>
        </ul>

        {/* CTA Buttons */}
        <div className="hidden md:flex gap-4">
          <button className="px-4 py-2 border rounded-xl border-primary text-primary hover:bg-primary hover:text-white hover:cursor-pointer transition">
            Login
          </button>
          <button className="px-4 py-2 rounded-xl bg-primary text-white hover:bg-primary/90 hover:cursor-pointer transition">
            Sign Up
          </button>
        </div>

      </nav>
    </div>
  );
};

export default Navbar;
