"use client";

import React, { useState } from "react";
import CategoryCard from "./CategoryCard";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import { useWalletStore } from "@/app/store/wallet-store";

const WalletSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [manageMode, setManageMode] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryColor, setNewCategoryColor] = useState("#FF6B6B");

  // Get data and actions from Zustand store
  const categories = useWalletStore((state) => state.categories);
  const selectedCategory = useWalletStore((state) => state.selectedCategory);
  const setSelectedCategory = useWalletStore((state) => state.setSelectedCategory);
  const addCategory = useWalletStore((state) => state.addCategory);
  const deleteCategory = useWalletStore((state) => state.deleteCategory);

  const prev = () =>
    setCurrentIndex((i) => (i === 0 ? categories.length - 1 : i - 1));
  const next = () =>
    setCurrentIndex((i) => (i === categories.length - 1 ? 0 : i + 1));

  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
      addCategory({
        name: newCategoryName.trim(),
        color: newCategoryColor,
        limit: 0
      });
      setNewCategoryName("");
      setNewCategoryColor("#FF6B6B");
      setShowAddModal(false);
    }
  };

  const handleCategoryClick = (category: any) => {
    if (manageMode) {
      // Delete category in manage mode
      if (confirm(`Are you sure you want to delete "${category.name}"?`)) {
        deleteCategory(category.id);
        // Adjust currentIndex if needed
        if (currentIndex >= categories.length - 1) {
          setCurrentIndex(Math.max(0, categories.length - 2));
        }
      }
    } else {
      // Select category in normal mode
      setSelectedCategory(category);
    }
  };

  if (categories.length === 0) {
    return (
      <section className="relative space-y-6 bg-green-300 p-5 shadow-xl rounded-3xl">
        <div className="text-center py-12">
          <p className="text-foreground/60 mb-4">No categories yet</p>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 transition mx-auto"
          >
            <Plus className="w-4 h-4" />
            Add Your First Category
          </button>
        </div>

        {/* Add Category Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm space-y-4">
              <h3 className="text-lg font-semibold">New Category</h3>

              <input
                placeholder="Category name"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                className="w-full border rounded-xl px-4 py-2"
                autoFocus
              />
              
              <div className="grid grid-cols-2 w-full">
                <p className="mt-3 ml-5">Choose a color :</p>
                <input 
                  type="color" 
                  value={newCategoryColor}
                  onChange={(e) => setNewCategoryColor(e.target.value)}
                  className="w-full h-12 rounded-xl cursor-pointer" 
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setNewCategoryName("");
                    setNewCategoryColor("#FF6B6B");
                  }}
                  className="px-4 py-2 text-sm hover:bg-gray-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddCategory}
                  className="px-4 py-2 rounded-xl bg-primary text-white text-sm hover:bg-primary/90 transition"
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="relative space-y-6 bg-green-300 p-5 shadow-xl rounded-3xl">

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
            {manageMode ? "Done" : "Manage"}
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative flex items-center justify-center h-[300px] overflow-hidden">

        <button
          onClick={prev}
          className="absolute left-0 z-20 p-3 rounded-full bg-white/80 backdrop-blur shadow hover:bg-white transition"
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
                  isManageMode={manageMode}
                  onClick={() => handleCategoryClick(category)}
                />
              </div>
            );
          })}
        </div>

        <button
          onClick={next}
          className="absolute right-0 z-20 p-3 rounded-full bg-white/80 backdrop-blur shadow hover:bg-white transition"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Helper */}
      <p className="text-sm text-center text-foreground/50">
        {manageMode
          ? "Click the active card to delete it"
          : "Click the active card to view details"}
      </p>

      {/* Add Category Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm space-y-4">
            <h3 className="text-lg font-semibold">New Category</h3>

            <input
              placeholder="Category name"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
              className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              autoFocus
            />
            
            <div className="grid grid-cols-2 w-full">
              <p className="mt-3 ml-5">Choose a color :</p>
              <input 
                type="color" 
                value={newCategoryColor}
                onChange={(e) => setNewCategoryColor(e.target.value)}
                className="w-full h-12 rounded-xl cursor-pointer" 
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  setShowAddModal(false);
                  setNewCategoryName("");
                  setNewCategoryColor("#FF6B6B");
                }}
                className="px-4 py-2 text-sm hover:bg-gray-100 rounded-xl transition"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCategory}
                disabled={!newCategoryName.trim()}
                className="px-4 py-2 rounded-xl bg-primary text-white text-sm hover:bg-primary/90 transition disabled:opacity-50 disabled:cursor-not-allowed"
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