"use client";

import { useState, type ComponentType } from "react";
import { Utensils, Shirt, Zap, Wifi, Car, FileText, ShoppingBag, MoreHorizontal, X, Plus, Trash2 } from "lucide-react";
import { useWalletStore } from "@/app/store/wallet-store";

const CategoryDetails = () => {
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [newExpense, setNewExpense] = useState({
    description: "",
    amount: "",
    date: new Date().toISOString().split('T')[0],
  });

  // Get data and actions from Zustand store
  const selectedCategory = useWalletStore((state) => state.selectedCategory);
  const setSelectedCategory = useWalletStore((state) => state.setSelectedCategory);
  const addExpense = useWalletStore((state) => state.addExpense);
  const deleteExpense = useWalletStore((state) => state.deleteExpense);

  if (!selectedCategory) return null;

  const iconMap: Record<string, ComponentType<any>> = {
    Food: Utensils,
    Clothes: Shirt,
    Electricity: Zap,
    "Phone & Internet": Wifi,
    Transport: Car,
    Bills: FileText,
    Shopping: ShoppingBag,
    Miscellaneous: MoreHorizontal,
  };

  const Icon = iconMap[selectedCategory.name] || MoreHorizontal;

  const handleAddExpense = () => {
    if (newExpense.description.trim() && newExpense.amount) {
      addExpense(selectedCategory.id, {
        description: newExpense.description.trim(),
        amount: parseFloat(newExpense.amount),
        date: newExpense.date,
      });
      
      // Reset form
      setNewExpense({
        description: "",
        amount: "",
        date: new Date().toISOString().split('T')[0],
      });
      setShowAddExpense(false);
    }
  };

  const handleDeleteExpense = (expenseId: number) => {
    if (confirm("Are you sure you want to delete this expense?")) {
      deleteExpense(selectedCategory.id, expenseId);
    }
  };

  const handleClose = () => {
    setSelectedCategory(null);
  };

  return (
    <div className="relative bg-green-300 rounded-3xl shadow-xl p-8 animate-slideUp">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground">{selectedCategory.name}</h2>
            <p className="text-foreground/60">Expenses breakdown</p>
          </div>
        </div>
        <button
          onClick={handleClose}
          className="w-10 h-10 rounded-xl bg-foreground/5 hover:bg-foreground/10 flex items-center justify-center transition"
        >
          <X className="w-5 h-5 text-foreground" />
        </button>
      </div>

      {/* Total Spent */}
      <div className="bg-linear-to-br from-green-50 to-purple-50 rounded-2xl p-6 mb-6">
        <p className="text-foreground/60 text-sm mb-2">Total Spent</p>
        <p className="text-4xl font-bold text-foreground">
          {selectedCategory.spent.toLocaleString()} <span className="text-xl text-foreground/60">DZD</span>
        </p>
      </div>

      {/* Expenses List */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">
            Recent Transactions ({selectedCategory.expenses.length})
          </h3>
          <button
            onClick={() => setShowAddExpense(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition text-sm"
          >
            <Plus className="w-4 h-4" />
            Add Expense
          </button>
        </div>

        <div className="space-y-2 max-h-64 overflow-y-auto">
          {selectedCategory.expenses.length === 0 ? (
            <div className="text-center py-12 text-foreground/50">
              <p>No expenses yet</p>
              <p className="text-sm mt-2">Click "Add Expense" to get started</p>
            </div>
          ) : (
            selectedCategory.expenses.map((expense, idx) => (
              <div
                key={expense.id}
                className="flex items-center justify-between p-4 bg-foreground/10 rounded-xl hover:bg-foreground/15 transition animate-fadeIn group"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="flex-1">
                  <p className="font-medium text-foreground">{expense.description}</p>
                  <p className="text-xs text-foreground/50">{expense.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <p className="text-lg font-bold text-foreground">
                    {expense.amount.toLocaleString()} DZD
                  </p>
                  <button
                    onClick={() => handleDeleteExpense(expense.id)}
                    className="opacity-0 group-hover:opacity-100 transition p-2 hover:bg-red-100 rounded-lg text-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Expense Modal */}
      {showAddExpense && (
        <div
          className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
          onClick={() => setShowAddExpense(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 max-w-md w-full animate-scaleIn"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-foreground">Add New Expense</h3>
              <button
                onClick={() => setShowAddExpense(false)}
                className="w-8 h-8 rounded-lg bg-foreground/5 hover:bg-foreground/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Description"
                value={newExpense.description}
                onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                className="w-full px-4 py-3 border border-foreground/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="number"
                placeholder="Amount (DZD)"
                value={newExpense.amount}
                onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                className="w-full px-4 py-3 border border-foreground/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="date"
                value={newExpense.date}
                onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
                className="w-full px-4 py-3 border border-foreground/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button 
                onClick={handleAddExpense}
                disabled={!newExpense.description.trim() || !newExpense.amount}
                className="w-full bg-primary text-white py-3 rounded-xl hover:bg-primary/90 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add Expense
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryDetails;