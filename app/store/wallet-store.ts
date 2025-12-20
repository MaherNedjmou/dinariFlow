// src/store/wallet-store.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Category, Expense, Goal } from '@/app/types/wallet';

interface WalletState {
  salary: number;
  categories: Category[];
  selectedCategory: Category | null;
  goals: Goal;
  
  // Actions
  setSalary: (salary: number) => void;
  setSelectedCategory: (category: Category | null) => void;
  addExpense: (categoryId: number, expense: Omit<Expense, 'id'>) => void;
  updateExpense: (categoryId: number, expenseId: number, expense: Partial<Expense>) => void;
  deleteExpense: (categoryId: number, expenseId: number) => void;
  addCategory: (category: Omit<Category, 'id' | 'spent' | 'expenses'>) => void;
  updateCategory: (categoryId: number, category: Partial<Category>) => void;
  deleteCategory: (categoryId: number) => void;
  updateGoals: (goals: Partial<Goal>) => void;
  resetWallet: () => void;
}

const initialCategories: Category[] = [
  {
    id: 1,
    name: "Food",
    spent: 0,
    color: "#FF6B6B",
    expenses: [],
  },
  {
    id: 2,
    name: "Clothes",
    spent: 0,
    color: "#4ECDC4",
    expenses: [],
  },
  {
    id: 3,
    name: "Electricity & Gas Bills",
    spent: 0,
    color: "#FFD93D",
    expenses: [],
  },
  {
    id: 4,
    name: "Water Bills",
    spent: 0,
    color: "#95E1D3",
    expenses: [],
  },
  {
    id: 5,
    name: "Phone & Internet",
    spent: 0,
    color: "#A8E6CF",
    expenses: [
    ],
  },
  {
    id: 6,
    name: "Transport",
    spent: 0,
    color: "#FFB6B9",
    expenses: [],
  },
];

const initialGoals: Goal = {
  objective: '',
  budget: 0,
  deadline: '',
};

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      salary: 0,
      categories: initialCategories,
      selectedCategory: null,
      goals: initialGoals,

      setSalary: (salary) => set({ salary }),

      setSelectedCategory: (category) => set({ selectedCategory: category }),

      addExpense: (categoryId, expense) =>
        set((state) => {
          // Find the highest expense ID across all categories
          const allExpenseIds = state.categories.flatMap((cat) => 
            cat.expenses.map((exp) => exp.id)
          );
          const newExpenseId = allExpenseIds.length > 0 
            ? Math.max(...allExpenseIds) + 1 
            : 1;

          const updatedCategories = state.categories.map((cat) =>
            cat.id === categoryId
              ? {
                  ...cat,
                  expenses: [
                    ...cat.expenses,
                    { ...expense, id: newExpenseId },
                  ],
                  spent: cat.spent + expense.amount,
                }
              : cat
          );

          // Also update selectedCategory if it matches
          const updatedSelectedCategory = state.selectedCategory?.id === categoryId
            ? updatedCategories.find(cat => cat.id === categoryId) || null
            : state.selectedCategory;

          return {
            categories: updatedCategories,
            selectedCategory: updatedSelectedCategory,
          };
        }),

      updateExpense: (categoryId, expenseId, updatedExpense) =>
        set((state) => {
          const updatedCategories = state.categories.map((cat) => {
            if (cat.id === categoryId) {
              const oldExpense = cat.expenses.find((exp) => exp.id === expenseId);
              const amountDiff = (updatedExpense.amount || oldExpense?.amount || 0) - (oldExpense?.amount || 0);
              
              return {
                ...cat,
                expenses: cat.expenses.map((exp) =>
                  exp.id === expenseId ? { ...exp, ...updatedExpense } : exp
                ),
                spent: cat.spent + amountDiff,
              };
            }
            return cat;
          });

          const updatedSelectedCategory = state.selectedCategory?.id === categoryId
            ? updatedCategories.find(cat => cat.id === categoryId) || null
            : state.selectedCategory;

          return {
            categories: updatedCategories,
            selectedCategory: updatedSelectedCategory,
          };
        }),

      deleteExpense: (categoryId, expenseId) =>
        set((state) => {
          const updatedCategories = state.categories.map((cat) => {
            if (cat.id === categoryId) {
              const expenseToDelete = cat.expenses.find(
                (exp) => exp.id === expenseId
              );
              return {
                ...cat,
                expenses: cat.expenses.filter((exp) => exp.id !== expenseId),
                spent: cat.spent - (expenseToDelete?.amount || 0),
              };
            }
            return cat;
          });

          const updatedSelectedCategory = state.selectedCategory?.id === categoryId
            ? updatedCategories.find(cat => cat.id === categoryId) || null
            : state.selectedCategory;

          return {
            categories: updatedCategories,
            selectedCategory: updatedSelectedCategory,
          };
        }),

      addCategory: (category) =>
        set((state) => {
          const newCategoryId = Math.max(0, ...state.categories.map((cat) => cat.id)) + 1;
          return {
            categories: [
              ...state.categories,
              {
                ...category,
                id: newCategoryId,
                spent: 0,
                expenses: [],
              },
            ],
          };
        }),

      updateCategory: (categoryId, updatedCategory) =>
        set((state) => ({
          categories: state.categories.map((cat) =>
            cat.id === categoryId ? { ...cat, ...updatedCategory } : cat
          ),
        })),

      deleteCategory: (categoryId) =>
        set((state) => ({
          categories: state.categories.filter((cat) => cat.id !== categoryId),
          selectedCategory:
            state.selectedCategory?.id === categoryId ? null : state.selectedCategory,
        })),

      updateGoals: (goals) =>
        set((state) => ({
          goals: { ...state.goals, ...goals },
        })),

      resetWallet: () =>
        set({
          salary: 50000,
          categories: initialCategories,
          selectedCategory: null,
          goals: initialGoals,
        }),
    }),
    {
      name: 'wallet-storage',
    }
  )
);

// Selectors for computed values
export const selectTotalSpent = (state: WalletState) =>
  state.categories.reduce((total, cat) => total + cat.spent, 0);

export const selectRemainingBudget = (state: WalletState) =>
  state.salary - selectTotalSpent(state);

export const selectCategoryById = (categoryId: number) => (state: WalletState) =>
  state.categories.find((cat) => cat.id === categoryId);