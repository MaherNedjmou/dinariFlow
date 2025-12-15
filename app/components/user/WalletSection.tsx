"use client";

import React, { useState } from "react";
import CategoryCard from "./CategoryCard";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";

type Category = {
  id: string | number;
  name: string;
  spent: number;
  expenses: any[];
  color?: string;
};

interface WalletSectionProps {
  categories: Category[];
  selectedCategory?: Category | null;
  onSelectCategory: (category: Category) => void;
}

const WalletSection: React.FC<WalletSectionProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [manageMode, setManageMode] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const prev = () =>
    setCurrentIndex((i) => (i === 0 ? categories.length - 1 : i - 1));
  const next = () =>
    setCurrentIndex((i) => (i === categories.length - 1 ? 0 : i + 1));

  return (
    <section className="relative space-y-6 bg-blue-100 p-5 rounded-3xl">

      {/* Header + Actions */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">
            Your Wallet
          </h2>
          <p className="text-foreground/60 text-sm">
            Manage your spending categories
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>

          <button
            onClick={() => setManageMode(!manageMode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm transition
              ${manageMode ? "bg-red-50 border-red-300 text-red-600" : "border-foreground/20"}
            `}
          >
            <Trash2 className="w-4 h-4" />
            Manage
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative flex items-center justify-center h-[300px] overflow-hidden">

        <button
          onClick={prev}
          className="absolute left-0 z-20 p-3 rounded-full bg-white/80 backdrop-blur shadow"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-3xl h-full flex items-center justify-center">
          {categories.map((category, index) => {
            const offset = index - currentIndex;

            return (
              <div
                key={category.id}
                className="absolute transition-all duration-500 ease-out"
                style={{
                  transform: `translateX(${offset * 260}px) scale(${index === currentIndex ? 1 : 0.85})`,
                  opacity: index === currentIndex ? 1 : 0.6,
                  zIndex: index === currentIndex ? 20 : 10,
                }}
              >
                <CategoryCard
                  category={category}
                  isActive={index === currentIndex}
                  onClick={() =>
                    manageMode
                      ? alert(`Delete ${category.name}`) // replace later
                      : onSelectCategory(category)
                  }
                />
              </div>
            );
          })}
        </div>

        <button
          onClick={next}
          className="absolute right-0 z-20 p-3 rounded-full bg-white/80 backdrop-blur shadow"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Helper */}
      <p className="text-sm text-center text-foreground/50">
        {manageMode
          ? "Click a card to delete it"
          : "Click the active card to view details"}
      </p>

      {/* Add Category Modal (simple) */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm space-y-4">
            <h3 className="text-lg font-semibold">New Category</h3>

            <input
              placeholder="Category name"
              className="w-full border rounded-xl px-4 py-2"
            />
            
            <div className="grid grid-cols-2 w-full">
              <p className="mt-3 ml-5">Choose a color :</p>
              <input type="color" className="w-full h-12 rounded-xl" />
            </div>
            

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-xl bg-primary text-white text-sm"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default WalletSection;
