import { Calendar, Edit2, TrendingUp, TrendingDown, AlertCircle } from "lucide-react";

interface SalaryHeaderProps {
  salary?: number;
  totalExpenses?: number;
  onEditSalary: () => void;
}

const SalaryHeader = ({ 
  salary = 50000, 
  totalExpenses = 1000,
  onEditSalary 
}: SalaryHeaderProps) => {
  const remaining = salary - totalExpenses;
  const percentageSpent = (totalExpenses / salary) * 100;
  const isOverBudget = remaining < 0;
  const isWarning = percentageSpent > 80 && !isOverBudget;

  return (
    <div className="relative w-full overflow-hidden bg-blue-100 rounded-3xl p-8 md:p-12 mb-8">
      {/* Decorative Blobs */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-300/20 rounded-full blur-3xl"></div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">

          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-2">
            {salary.toLocaleString()} <span className="text-3xl md:text-5xl text-foreground/60">DZD</span>
          </h1>

          {/* Status Badge */}
          <div className={`px-4 py-2 rounded-xl flex items-center gap-2 ${
            isOverBudget 
              ? 'bg-red-100 text-red-600' 
              : isWarning 
              ? 'bg-yellow-100 text-yellow-600'
              : 'bg-green-100 text-green-600'
          }`}>
            {isOverBudget ? (
              <>
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm font-semibold">Over Budget</span>
              </>
            ) : isWarning ? (
              <>
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm font-semibold">Warning</span>
              </>
            ) : (
              <>
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm font-semibold">On Track</span>
              </>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-foreground/60">Spending Progress</span>
            <span className="text-sm font-semibold text-foreground">
              {percentageSpent.toFixed(1)}%
            </span>
          </div>
          <div className="h-3 bg-white/50 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                isOverBudget 
                  ? 'bg-red-500' 
                  : isWarning 
                  ? 'bg-yellow-500'
                  : 'bg-green-500'
              }`}
              style={{ width: `${Math.min(percentageSpent, 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Total Expenses */}
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4">
            <p className="text-foreground/60 text-xs mb-1">Total Expenses</p>
            <p className="text-2xl font-bold text-foreground">
              {totalExpenses.toLocaleString()} <span className="text-sm text-foreground/60">DZD</span>
            </p>
          </div>

          {/* Remaining Budget */}
          <div className={`rounded-2xl p-4 ${
            isOverBudget 
              ? 'bg-red-100/80' 
              : 'bg-white/60 backdrop-blur-sm'
          }`}>
            <p className="text-foreground/60 text-xs mb-1 flex items-center gap-1">
              {isOverBudget ? (
                <>
                  <TrendingDown className="w-3 h-3" />
                  Over Budget
                </>
              ) : (
                'Remaining Budget'
              )}
            </p>
            <p className={`text-2xl font-bold ${
              isOverBudget ? 'text-red-600' : 'text-green-600'
            }`}>
              {isOverBudget ? '-' : ''}{Math.abs(remaining).toLocaleString()} <span className="text-sm opacity-60">DZD</span>
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center gap-4 text-sm text-foreground/60">
          <button 
            onClick={onEditSalary}
            className="flex items-center gap-2 text-primary hover:underline transition"
          >
            <Edit2 className="w-4 h-4" />
            Edit salary
          </button>
        </div>

        {/* Warning Message */}
        {isOverBudget && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-red-900 mb-1">
                You've exceeded your monthly budget
              </p>
              <p className="text-xs text-red-700">
                Consider reviewing your expenses and adjusting your spending habits.
              </p>
            </div>
          </div>
        )}

        {isWarning && !isOverBudget && (
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-yellow-900 mb-1">
                You're close to your budget limit
              </p>
              <p className="text-xs text-yellow-700">
                You've spent {percentageSpent.toFixed(1)}% of your monthly budget. Be mindful of your spending.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalaryHeader;