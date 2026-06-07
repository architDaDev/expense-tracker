import { useState } from "react";
import api from "../services/api";

function ExpenseForm({ fetchExpenses }) {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    category: "food",
    description: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/api/expenses", {
        ...formData,
        amount: Number(formData.amount),
      });

      setFormData({
        name: "",
        amount: "",
        category: "food",
        description: "",
      });

      fetchExpenses();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-zinc-900 p-6 rounded-xl"
    >
      <h2 className="text-xl font-semibold mb-4">
        Add Expense
      </h2>

      <div className="grid gap-4">
        <input
          value={formData.name}
          placeholder="Expense Name"
          className="p-3 bg-zinc-800 rounded"
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
        />

        <input
          value={formData.amount}
          type="number"
          placeholder="Amount"
          className="p-3 bg-zinc-800 rounded"
          onChange={(e) =>
            setFormData({
              ...formData,
              amount: e.target.value,
            })
          }
        />

        <select
          value={formData.category}
          className="p-3 bg-zinc-800 rounded"
          onChange={(e) =>
            setFormData({
              ...formData,
              category: e.target.value,
            })
          }
        >
          <option value="food">Food</option>
          <option value="rent">Rent</option>
          <option value="travel">Travel</option>
          <option value="subscription">Subscription</option>
          <option value="maintenance">Maintenance</option>
          <option value="other">Other</option>
        </select>

        <textarea
          value={formData.description}
          placeholder="Description"
          className="p-3 bg-zinc-800 rounded"
          onChange={(e) =>
            setFormData({
              ...formData,
              description: e.target.value,
            })
          }
        />

        <button
          className="bg-white text-black p-3 rounded font-semibold"
        >
          Add Expense
        </button>
      </div>
    </form>
  );
}

export default ExpenseForm;