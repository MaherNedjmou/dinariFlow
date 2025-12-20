"use client";

import Image from "next/image";
import { useWalletStore } from "@/app/store/wallet-store";
import SalaryHeader from "@/app/components/user/SalaryHeader";
import WalletSection from "@/app/components/user/WalletSection";
import CategoryDetails from "@/app/components/user/CategoryDetails";
import StickyNote from "@/app/components/user/StickyNote";
import logo_icon from "@/public/logo_icon.png";
import logo_name from "@/public/logo_name.png";

export default function Dashboard() {
  // Get selectedCategory from Zustand store
  const selectedCategory = useWalletStore((state) => state.selectedCategory);
  const setSelectedCategory = useWalletStore((state) => state.setSelectedCategory);

  return (
    <div className="min-h-screen p-6 bg-linear-to-br from-blue-50 to-purple-50">
      {/* Logo Section */}
      <div className="w-full flex items-center gap-4 mb-6">
        <Image src={logo_icon} alt="Logo Icon" width={60} height={40} />
        <Image src={logo_name} alt="Logo Name" width={150} height={40} />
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