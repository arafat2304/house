import { useState } from "react";
import API from "../api";

export default function ExpenseForm({ onDone }) {
  const [form, setForm] = useState({
    amount: "",
    type: "out",
    category: "",
    source: "",
    notes: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/transactions", form);
    setForm({ amount: "", type: "out", category: "", source: "", notes: "" });
    onDone();
  };

  return (
    <form
      onSubmit={submit}
      className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-white p-4 rounded-lg shadow"
    >
      <input
        className="border p-2 rounded"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      <select
        className="border p-2 rounded"
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
      >
        <option value="in">Received (Income)</option>
        <option value="out">Spent (Expense)</option>
      </select>

      <input
        className="border p-2 rounded"
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />

      <input
        className="border p-2 rounded"
        placeholder="Source / Note"
        value={form.source}
        onChange={(e) => setForm({ ...form, source: e.target.value })}
      />

      <input
        className="md:col-span-4 border p-2 rounded"
        placeholder="Short notes"
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
      />

      <button className="md:col-span-4 bg-blue-600 text-black p-2 rounded">
        Add Entry
      </button>
    </form>
  );
}
