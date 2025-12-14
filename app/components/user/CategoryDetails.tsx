import { useState, type ComponentType } from "react";
import { Utensils, Shirt, Zap, Wifi, Car, FileText, ShoppingBag, MoreHorizontal, X, Plus } from "lucide-react";

const CategoryDetails = ({
  category,
  onClose,
}: {
  category: {
    name: string;
    spent: number;
    expenses: { description: string; date: string; amount: number }[];
  };
  onClose: () => void;
}) => {
  const [showAddExpense, setShowAddExpense] = useState(false);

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

  const Icon = iconMap[category.name] || MoreHorizontal;

  return (
    <div className="relative z-999 bg-white rounded-3xl shadow-2xl p-8 mt-6 animate-slideUp">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-foreground">{category.name}</h2>
            <p className="text-foreground/60">Monthly expenses breakdown</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-10 h-10 rounded-xl bg-foreground/5 hover:bg-foreground/10 flex items-center justify-center transition"
        >
          <X className="w-5 h-5 text-foreground" />
        </button>
      </div>

      {/* Total Spent */}
      <div className="bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl p-6 mb-6">
        <p className="text-foreground/60 text-sm mb-2">Total Spent This Month</p>
        <p className="text-4xl font-bold text-foreground">
          {category.spent.toLocaleString()} <span className="text-xl text-foreground/60">DZD</span>
        </p>
      </div>

      {/* Expenses List */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-foreground">Recent Transactions</h3>
          <button
            onClick={() => setShowAddExpense(true)}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition text-sm"
          >
            <Plus className="w-4 h-4" />
            Add Expense
          </button>
        </div>

        <div className="space-y-2 max-h-64 overflow-y-auto">
          {category.expenses.map((expense, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-4 bg-foreground/5 rounded-xl hover:bg-foreground/10 transition animate-fadeIn"
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div>
                <p className="font-medium text-foreground">{expense.description}</p>
                <p className="text-xs text-foreground/50">{expense.date}</p>
              </div>
              <p className="text-lg font-bold text-foreground">{expense.amount.toLocaleString()} DZD</p>
            </div>
          ))}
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
                className="w-full px-4 py-3 border border-foreground/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="number"
                placeholder="Amount (DZD)"
                className="w-full px-4 py-3 border border-foreground/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="date"
                className="w-full px-4 py-3 border border-foreground/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="w-full bg-primary text-white py-3 rounded-xl hover:bg-primary/90 transition font-semibold">
                Add Expense
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes growUp {
          from {
            height: 0;
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
          animation-fill-mode: both;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        .animate-growUp {
          animation: growUp 0.5s ease-out;
          animation-fill-mode: both;
        }
      `}</style>
    </div>
  );
};

export default CategoryDetails;