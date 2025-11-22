import { useEffect, useState } from "react";
import API from "../api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";

export default function Expenses() {
  const [list, setList] = useState([]);

  const fetchData = () => {
    API.get("/transactions")
      .then((res) => setList(res.data))
      .catch(console.error);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h2>Expenses & Money Received</h2>
      <ExpenseForm onDone={fetchData} />
      <ExpenseTable items={list} onChanged={fetchData} />
    </div>
  );
}
