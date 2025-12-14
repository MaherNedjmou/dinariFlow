"use client";

import { useState } from "react";
import SalaryHeader from "@/app/components/user/SalaryHeader";
import WalletSection from "@/app/components/user/WalletSection";
import CategoryDetails from "@/app/components/user/CategoryDetails";

type Expense = {
  description: string;
  amount: number;
  date: string;
};

type Category = {
  id: number;
  name: string;
  spent: number;
  expenses: Expense[];
};

export default function Dashboard() {
  const [salary, setSalary] = useState(50000);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const categories = [
    {
      id: 1,
      name: "Food",
      spent: 12500,
      expenses: [
        { description: "Restaurant lunch", amount: 1500, date: "2024-12-10" },
        { description: "Grocery shopping", amount: 4500, date: "2024-12-08" },
        { description: "Coffee shop", amount: 800, date: "2024-12-05" },
        { description: "Fast food", amount: 1200, date: "2024-12-03" },
        { description: "Bakery", amount: 1500, date: "2024-12-01" },
      ],
    },
    {
      id: 2,
      name: "Clothes",
      spent: 8000,
      expenses: [
        { description: "Winter jacket", amount: 5000, date: "2024-12-09" },
        { description: "Shoes", amount: 3000, date: "2024-12-02" },
      ],
    },
    {
      id: 3,
      name: "Electricity",
      spent: 3500,
      expenses: [
        { description: "Monthly bill", amount: 3500, date: "2024-12-01" },
      ],
    },
    {
      id: 4,
      name: "Phone & Internet",
      spent: 2500,
      expenses: [
        { description: "Internet subscription", amount: 1500, date: "2024-12-01" },
        { description: "Phone credit", amount: 1000, date: "2024-12-05" },
      ],
    },
    {
      id: 5,
      name: "Transport",
      spent: 4200,
      expenses: [
        { description: "Gas", amount: 3000, date: "2024-12-07" },
        { description: "Taxi", amount: 1200, date: "2024-12-04" },
      ],
    },
    {
      id: 6,
      name: "Bills",
      spent: 6000,
      expenses: [
        { description: "Water bill", amount: 2000, date: "2024-12-01" },
        { description: "Insurance", amount: 4000, date: "2024-12-01" },
      ],
    },
    {
      id: 7,
      name: "Shopping",
      spent: 5500,
      expenses: [
        { description: "Electronics", amount: 3500, date: "2024-12-06" },
        { description: "Books", amount: 2000, date: "2024-12-03" },
      ],
    },
    {
      id: 8,
      name: "Miscellaneous",
      spent: 3800,
      expenses: [
        { description: "Gift", amount: 2500, date: "2024-12-08" },
        { description: "Other", amount: 1300, date: "2024-12-02" },
      ],
    },
  ];

  return (
    <div className="min-h-screen isolate bg-linear-to-br from-blue-50 via-white to-purple-50/30">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-10">

        {/* 1️⃣ Salary Header */}
        <SalaryHeader salary={salary} onEditSalary={() => {}} />

        {/* 2️⃣ Main Dashboard Area */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 items-start">

          {/* Wallet / Categories */}
          <section className="space-y-6">

            <WalletSection
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={(category) =>
                setSelectedCategory(category as Category)
              }
            />
          </section>

          {/* 3️⃣ Category Details Panel */}
          <aside className="relative">
            {selectedCategory ? (
              <div className="sticky top-6">
                <CategoryDetails
                  category={selectedCategory}
                  onClose={() => setSelectedCategory(null)}
                />
              </div>
            ) : (
              <div className="hidden lg:flex h-full items-center justify-center rounded-2xl border border-dashed border-foreground/20 text-foreground/50">
                Select a category to view details
              </div>
            )}
          </aside>

        </div>
      </div>
    </div>
  );
}
