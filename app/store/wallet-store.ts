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
    spent: 12500,
    color: "#FF6B6B",
    expenses: [
      { id: 1, description: "Restaurant lunch", amount: 1500, date: "2024-12-10" },
      { id: 2, description: "Grocery shopping", amount: 4500, date: "2024-12-08" },
      { id: 3, description: "Coffee shop", amount: 800, date: "2024-12-05" },
      { id: 4, description: "Fast food", amount: 1200, date: "2024-12-03" },
      { id: 5, description: "Bakery", amount: 1500, date: "2024-12-01" },
    ],
  },
  {
    id: 2,
    name: "Clothes",
    spent: 8000,
    color: "#4ECDC4",
    expenses: [
      { id: 6, description: "Winter jacket", amount: 5000, date: "2024-12-09" },
      { id: 7, description: "Shoes", amount: 3000, date: "2024-12-02" },
    ],
  },
  {
    id: 3,
    name: "Electricity",
    spent: 3500,
    color: "#FFD93D",
    expenses: [
      { id: 8, description: "Monthly bill", amount: 3500, date: "2024-12-01" },
    ],
  },
  {
    id: 4,
    name: "Phone & Internet",
    spent: 2500,
    color: "#95E1D3",
    expenses: [
      { id: 9, description: "Internet subscription", amount: 1500, date: "2024-12-01" },
      { id: 10, description: "Phone credit", amount: 1000, date: "2024-12-05" },
    ],
  },
  {
    id: 5,
    name: "Transport",
    spent: 4200,
    color: "#A8E6CF",
    expenses: [
      { id: 11, description: "Gas", amount: 3000, date: "2024-12-07" },
      { id: 12, description: "Taxi", amount: 1200, date: "2024-12-04" },
    ],
  },
  {
    id: 6,
    name: "Bills",
    spent: 6000,
    color: "#FFB6B9",
    expenses: [
      { id: 13, description: "Water bill", amount: 2000, date: "2024-12-01" },
      { id: 14, description: "Insurance", amount: 4000, date: "2024-12-01" },
    ],
  },
  {
    id: 7,
    name: "Shopping",
    spent: 5500,
    color: "#C7CEEA",
    expenses: [
      { id: 15, description: "Electronics", amount: 3500, date: "2024-12-06" },
      { id: 16, description: "Books", amount: 2000, date: "2024-12-03" },
    ],
  },
  {
    id: 8,
    name: "Miscellaneous",
    spent: 3800,
    color: "#FFDAC1",
    expenses: [
      { id: 17, description: "Gift", amount: 2500, date: "2024-12-08" },
      { id: 18, description: "Other", amount: 1300, date: "2024-12-02" },
    ],
  },
];

const initialGoals: Goal = {
  objective: 'Complete project proposal',
  budget: 5000,
  deadline: 'Dec 31, 2025',
};

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      salary: 50000,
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