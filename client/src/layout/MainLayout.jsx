import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {
  return (
    <div className="flex bg-zinc-950 min-h-screen text-white">
      <Sidebar />

      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}

export default MainLayout;