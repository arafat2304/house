import API from "../api";

export default function ExpenseTable({ items, onChanged }) {
  const deleteTx = async (id) => {
    if (!confirm("Delete this record?")) return;
    await API.delete(`/transactions/${id}`);
    onChanged();
  };

  return (
    <table style={{ width: "100%", marginTop: 20, borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th>Date</th>
          <th>Type</th>
          <th>Amount</th>
          <th>Category</th>
          <th>Notes</th>
          <th>Receipt</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        {items.map((tx) => (
          <tr key={tx._id}>
            <td>{new Date(tx.date).toLocaleDateString()}</td>
            <td>{tx.type}</td>
            <td>{tx.amount}</td>
            <td>{tx.category}</td>
            <td>{tx.notes}</td>
            <td>
              {tx.receiptUrl ? (
                <a
                  href={`${import.meta.env.VITE_API_URL.replace("/api", "")}${
                    tx.receiptUrl
                  }`}
                  target="_blank"
                >
                  View
                </a>
              ) : (
                "-"
              )}
            </td>
            <td>
              <button onClick={() => deleteTx(tx._id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
