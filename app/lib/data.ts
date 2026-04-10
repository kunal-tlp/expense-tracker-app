export type Expense = {
  id: string;
  category: string;
  amount: number;
  description: string;
};

export let expenses: Expense[] = [
  {
    id: "1",
    category: "Groceries",
    amount: 500,
    description: "Weekly vegetables and milk",
  },
  {
    id: "2",
    category: "Transport",
    amount: 150,
    description: "Uber to office",
  },
];

export const addExpenseToStore = (expense: Expense) => {
  expenses.push(expense);
};

export const deleteExpenseFromStore = (id: string) => {
  expenses = expenses.filter((exp) => exp.id !== id);
};
