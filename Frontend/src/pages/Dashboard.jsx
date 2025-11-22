import { useEffect, useState } from "react";
import API from "../api";

export default function Dashboard() {
  const [summary, setSummary] = useState({
    totalIn: 0,
    totalOut: 0,
    remaining: 0,
  });

  const [recent, setRecent] = useState([]);

  useEffect(() => {
    // Get summary
    API.get("/transactions/summary").then((res) => setSummary(res.data));

    // Get recent 8 entries
    API.get("/transactions").then((res) =>
      setRecent(res.data.slice(0, 8))
    );
  }, []);

  return (
    <div className="space-y-6">

      <h2 className="text-3xl font-bold">Dashboard Overview</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Money Received */}
        <div className="bg-green-500 text-white p-6 rounded-xl shadow-lg">
          <p className="text-xl font-semibold">Money Received</p>
          <p className="text-4xl font-bold mt-2">₹{summary.totalIn}</p>
        </div>

        {/* Money Spent */}
        <div className="bg-red-500 text-white p-6 rounded-xl shadow-lg">
          <p className="text-xl font-semibold">Money Spent</p>
          <p className="text-4xl font-bold mt-2">₹{summary.totalOut}</p>
        </div>

        {/* Remaining */}
        <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg">
          <p className="text-xl font-semibold">Remaining Amount</p>
          <p className="text-4xl font-bold mt-2">₹{summary.remaining}</p>
        </div>

      </div>

      {/* Recent Transactions */}
      <div className="bg-white p-6 mb-8 rounded-xl shadow">
        <h3 className="text-xl font-bold mb-4">Recent Transactions</h3>

        <div className="space-y-3">
          {recent.map((tx) => (
            <div
              key={tx._id}
              className={`p-4 rounded-lg flex justify-between shadow-sm ${
                tx.type === "in"
                  ? "bg-green-100"
                  : "bg-red-100"
              }`}
            >
              <div>
                <p className="font-semibold text-lg">
                  {tx.type === "in" ? "Received" : "Spent"} — ₹{tx.amount}
                </p>

                {/* CATEGORY + NOTES */}
                <p className="text-sm text-gray-600">
                  {tx.notes ? ` • ${tx.notes}` : ""}
                </p>
              </div>

              <p className="text-sm text-gray-700">
                {new Date(tx.date).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
