import ExpenseItem from "./ExpenseItem";
import type { Expense } from "../lib/data";

interface ExpenseListProps {
  expenses: Expense[];
}

export default function ExpenseList({ expenses }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
        <p className="font-medium text-gray-600">No expenses found</p>
        <p className="text-sm mt-1">Add your first expense above!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 text-gray-800">
        Recent Transactions
      </h2>
      <div className="space-y-3">
        {[...expenses].reverse().map((expense) => (
          <ExpenseItem key={expense.id} expense={expense} />
        ))}
      </div>
    </div>
  );
}
