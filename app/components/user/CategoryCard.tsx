"use client";

import {
  Utensils,
  Shirt,
  Zap,
  Wifi,
  Car,
  FileText,
  ShoppingBag,
  MoreHorizontal,
  Trash2,
} from "lucide-react";
import { Category } from "@/app/types/wallet";

interface CategoryCardProps {
  category: Category;
  onClick: () => void;
  isActive: boolean;
  isManageMode?: boolean;
}

const iconMap = {
  Food: Utensils,
  Clothes: Shirt,
  Electricity: Zap,
  "Phone & Internet": Wifi,
  Transport: Car,
  Bills: FileText,
  Shopping: ShoppingBag,
  Miscellaneous: MoreHorizontal,
};

const colorMap: Record<string, string> = {
  Food: "from-blue-400 via-blue-500 to-blue-600",
  Clothes: "from-red-400 via-red-500 to-red-600",
  Electricity: "from-yellow-400 via-yellow-500 to-yellow-600",
  "Phone & Internet": "from-purple-400 via-purple-500 to-purple-600",
  Transport: "from-green-400 via-green-500 to-green-600",
  Bills: "from-orange-400 via-orange-500 to-orange-600",
  Shopping: "from-pink-400 via-pink-500 to-pink-600",
  Miscellaneous: "from-gray-400 via-gray-500 to-gray-600",
};

export default function CategoryCard({
  category,
  onClick,
  isActive,
  isManageMode = false,
}: CategoryCardProps) {
  const Icon =
    iconMap[category.name as keyof typeof iconMap] || MoreHorizontal;
  
  // Use custom color from category or fallback to predefined gradient
  const hasCustomColor = category.color && !colorMap[category.name];
  const gradient = colorMap[category.name] ?? colorMap.Miscellaneous;

  const progress = category.limit
    ? Math.min((category.spent / category.limit) * 100, 100)
    : null;

  return (
    <div
      onClick={onClick}
      className={`
        relative w-60 h-[150px] rounded-2xl overflow-hidden cursor-pointer
        transition-all duration-500 ease-out
        ${isActive ? "scale-105" : "scale-95 opacity-80 hover:opacity-100"}
        ${isManageMode && isActive ? "ring-2 ring-red-500" : ""}
      `}
    >
      {/* Background - Custom color or Gradient */}
      {hasCustomColor ? (
        <div 
          className="absolute inset-0" 
          style={{ 
            background: `linear-gradient(135deg, ${category.color}dd 0%, ${category.color} 50%, ${category.color}cc 100%)` 
          }} 
        />
      ) : (
        <div className={`absolute inset-0 bg-linear-to-br ${gradient}`} />
      )}

      {/* Glass Overlay */}
      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />

      {/* Glow */}
      {isActive && !isManageMode && (
        <div className="absolute -inset-1 bg-white/30 blur-xl opacity-40" />
      )}

      {/* Delete Mode Overlay */}
      {isManageMode && isActive && (
        <div className="absolute inset-0 bg-red-500/20 backdrop-blur-sm flex items-center justify-center z-10">
          <div className="bg-white rounded-full p-4 shadow-lg">
            <Trash2 className="w-8 h-8 text-red-600" />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="relative h-full p-4 flex flex-col justify-between text-white">

        {/* Top */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shadow">
              <Icon className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold leading-tight">
                {category.name}
              </h3>
              <p className="text-xs text-white/80">
                {category.expenses.length} tx
              </p>
            </div>
          </div>
        </div>

        {/* Amount */}
        <div>
          <p className="text-[11px] text-white/80">Spent</p>
          <p className="text-2xl font-bold tracking-tight">
            {category.spent.toLocaleString()}
            <span className="text-sm ml-1 font-medium">DZD</span>
          </p>

          {/* Optional Progress */}
          {progress !== null && (
            <div className="mt-2 h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Active Pulse */}
      {isActive && !isManageMode && (
        <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
      )}

      {/* Delete Indicator */}
      {isManageMode && isActive && (
        <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          DELETE
        </div>
      )}
    </div>
  );
}