import { useEffect, useState } from "react";
import api from "../services/api";
import MainLayout from "../layout/MainLayout";
import StatCard from "../components/StatCard";

function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const res = await api.get("/api/expenses");

      setExpenses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const totalSpent = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const budget =
    Number(localStorage.getItem("budget")) || 0;

  const remaining = budget - totalSpent;

  const categories =
    new Set(
      expenses.map(
        (expense) => expense.category
      )
    ).size;

  return (
    <MainLayout>
      <h1 className="text-3xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-4 gap-4">
        <StatCard
          title="Spent"
          value={`₹${totalSpent}`}
        />

        <StatCard
          title="Budget"
          value={`₹${budget}`}
        />

        <StatCard
          title="Remaining"
          value={`₹${remaining}`}
        />

        <StatCard
          title="Categories"
          value={categories}
        />
      </div>
    </MainLayout>
  );
}

export default Dashboard;