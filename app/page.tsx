import { expenses } from "./lib/data";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

export const dynamic = "force-dynamic";

export default function Dashboard() {
  const totalExpenses = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center pt-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Expense Tracker
          </h1>
          <p className="text-gray-500">Manage your money efficiently</p>
        </header>

        <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-6 text-white shadow-xl shadow-emerald-900/10 mb-8 border border-emerald-500/20">
          <h2 className="text-emerald-100 font-medium mb-1 opacity-90 select-none">
            Total Expenditures
          </h2>
          <div className="text-4xl font-bold tracking-tight">
            ₹{totalExpenses.toFixed(2)}
          </div>
        </div>

        <ExpenseForm />

        <ExpenseList expenses={expenses} />

        <footer className="mt-16 text-center text-sm text-gray-400">
          <p>Built with Next.js App Router & React Server Components</p>
        </footer>
      </div>
    </main>
  );
}
