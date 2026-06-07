import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-zinc-900 text-white min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-8">
        FinTrack
      </h1>

      <div className="flex flex-col gap-4">
        <Link to="/dashboard">Dashboard</Link>

        <Link to="/expenses">Expenses</Link>

        <Link to="/settings">Settings</Link>
      </div>
    </div>
  );
}

export default Sidebar;