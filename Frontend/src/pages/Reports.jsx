export default function Reports() {
  const downloadCsv = () => {
    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1;

    window.location.href = `${
      import.meta.env.VITE_API_URL
    }/transactions/export/csv?year=${year}&month=${month}`;
  };

  return (
    <div>
      <h2>Download Reports</h2>

      <button onClick={downloadCsv}>Download Current Month CSV</button>
    </div>
  );
}
