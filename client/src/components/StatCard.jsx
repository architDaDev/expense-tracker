function StatCard({ title, value }) {
  return (
    <div className="bg-zinc-900 rounded-xl p-6">
      <h3 className="text-zinc-400">
        {title}
      </h3>

      <p className="text-3xl font-bold mt-2">
        {value}
      </p>
    </div>
  );
}

export default StatCard;