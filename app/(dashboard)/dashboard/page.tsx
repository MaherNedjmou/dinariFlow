"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { LogOut, UserCircle } from "lucide-react";
import { useWalletStore } from "@/app/store/wallet-store";
import SalaryHeader from "@/app/components/user/SalaryHeader";
import WalletSection from "@/app/components/user/WalletSection";
import CategoryDetails from "@/app/components/user/CategoryDetails";
import StickyNote from "@/app/components/user/StickyNote";
import logo_icon from "@/public/logo_icon.png";
import logo_name from "@/public/logo_name.png";

export default function Dashboard() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const selectedCategory = useWalletStore((state) => state.selectedCategory);
  const setSelectedCategory = useWalletStore((state) => state.setSelectedCategory);

  // Mock user data
  const userEmail = "user@gmail.com";
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };

    if (userMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [userMenuOpen]);

  const handleLogout = () => {
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen p-6 bg-linear-to-br from-green-50 to-purple-50">
      {/* Header */}
      <div className="flex items-center justify-between">
        {/* Logo Section */}
        <div className="w-full flex items-center gap-4 mb-6">
          <Image src={logo_icon} alt="Logo Icon" width={60} height={40} />
          <Image src={logo_name} alt="Logo Name" width={150} height={40} />
        </div>

        {/* User Section with Dropdown */}
        <div className="relative" ref={userMenuRef}>
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 hover:opacity-80 transition"
          >
            <UserCircle className="w-10 h-10 cursor-pointer hover:scale-110 transition" />
          </button>

          {/* User Dropdown Menu */}
          {userMenuOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              {/* User Info Section */}
              <div className="px-4 py-3 bg-linear-to-r from-green-50 to-purple-50 border-b border-gray-200">
                <div className="flex flex-col gap-3">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      Signed in as
                    </p>
                    <p className="text-sm text-gray-600 truncate" title={userEmail}>
                      {userEmail}
                    </p>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="w-full px-4 py-3 flex items-center gap-3 text-left hover:bg-gray-50 transition text-red-600 hover:text-red-700"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
      <div className="flex flex-col lg:flex-row lg:justify-between gap-10 mt-5">
        {/* Sticky Note */}
        <StickyNote />

        {/* Salary Header */}
        <SalaryHeader />
      </div>

      {/* Main Dashboard Area */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_32%] gap-10 items-start">
        {/* Wallet / Categories */}
        <section className="space-y-6">
          <WalletSection />
        </section>

        {/* Category Details Panel */}
        <aside className="relative">
          {selectedCategory ? (
            <div className="top-6">
              <CategoryDetails />
            </div>
          ) : (
            <div className="hidden lg:flex h-100 items-center justify-center rounded-2xl border border-dashed border-foreground/50 text-foreground/50">
              Select a category to view details
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}