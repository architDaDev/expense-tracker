import { useEffect, useState } from "react";
import MainLayout from "../layout/MainLayout";

function Settings() {
  const [budget, setBudget] = useState("");

  useEffect(() => {
    const savedBudget =
      localStorage.getItem("budget");

    if (savedBudget) {
      setBudget(savedBudget);
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem(
      "budget",
      budget
    );

    alert("Budget Saved!");
  };

  return (
    <MainLayout>
      <div className="max-w-lg">
        <h1 className="text-3xl font-bold mb-6">
          Settings
        </h1>

        <div className="bg-zinc-900 p-6 rounded-xl">
          <h2 className="text-xl font-semibold mb-4">
            Monthly Budget
          </h2>

          <input
            type="number"
            value={budget}
            placeholder="Enter Monthly Budget"
            className="w-full p-3 bg-zinc-800 rounded mb-4"
            onChange={(e) =>
              setBudget(e.target.value)
            }
          />

          <button
            onClick={handleSave}
            className="bg-white text-black px-5 py-3 rounded font-semibold"
          >
            Save Budget
          </button>
        </div>
      </div>
    </MainLayout>
  );
}

export default Settings;