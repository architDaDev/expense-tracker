import { useEffect, useState } from "react";

import api from "../services/api";

import MainLayout from "../layout/MainLayout";

import ExpenseForm from "../components/ExpenseForm";

import ExpenseTable from "../components/ExpenseTable";

function Expenses() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    try {
      const res = await api.get(
        "/api/expenses"
      );

      setExpenses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <MainLayout>
      <div className="grid gap-6">
        <ExpenseForm
          fetchExpenses={fetchExpenses}
        />

        <ExpenseTable
          expenses={expenses}
          fetchExpenses={fetchExpenses}
        />
      </div>
    </MainLayout>
  );
}

export default Expenses;