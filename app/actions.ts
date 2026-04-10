"use server";

import { revalidatePath } from "next/cache";
import { addExpenseToStore, deleteExpenseFromStore } from "./lib/data";

export async function addExpenseAction(formData: FormData) {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const category = formData.get("category")?.toString();
  const amount = Number(formData.get("amount"));
  const description = formData.get("description")?.toString();

  if (!category || !description || isNaN(amount) || amount < 0) {
    return { error: "Invalid input. Please ensure amount is not negative." };
  }

  const newExpense = {
    id: crypto.randomUUID(),
    category,
    amount,
    description,
  };

  addExpenseToStore(newExpense);
  revalidatePath("/");

  return { success: true };
}

export async function deleteExpenseAction(id: string) {
  await new Promise((resolve) => setTimeout(resolve, 300));

  deleteExpenseFromStore(id);
  revalidatePath("/");

  return { success: true };
}
