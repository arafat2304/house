export default function SummaryCard({ title, value }) {
  return (
    <div className="bg-white shadow-sm rounded-lg p-4">
      <p className="text-sm text-gray-600">{title}</p>
      <p className="text-2xl font-bold text-blue-600 mt-1">₹{value}</p>
    </div>
  );
}
