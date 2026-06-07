import api from "../services/api";

function ExpenseTable({
  expenses,
  fetchExpenses,
}) {
  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/expenses/${id}`);

      fetchExpenses();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="bg-zinc-900 rounded-xl p-6">
      <h2 className="text-xl font-semibold mb-4">
        Expenses
      </h2>

      <table className="w-full">
        <thead>
          <tr className="text-left border-b border-zinc-700">
            <th>Name</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((expense) => (
            <tr
              key={expense._id}
              className="border-b border-zinc-800"
            >
              <td>{expense.name}</td>

              <td>
                ₹{expense.amount}
              </td>

              <td>
                {expense.category}
              </td>

              <td>
                {new Date(
                  expense.date
                ).toLocaleDateString()}
              </td>

              <td>
                <button
                  onClick={() =>
                    handleDelete(
                      expense._id
                    )
                  }
                  className="text-red-500"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseTable;