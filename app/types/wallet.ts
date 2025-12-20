export type Expense = {
    id: number;
    description: string;
    amount: number;
    date: string;
};

export type Category = {
    id: number;
    name: string;
    spent: number;
    expenses: Expense[];
    color: string;
    limit?: number | null;
};

export type Goal = {
    objective: string;
    budget: number;
    deadline: string;
};

export type Wallet = {
    salary: number;
    categories: Category[];
    selectedCategory: Category | null;
    goals: Goal;
};