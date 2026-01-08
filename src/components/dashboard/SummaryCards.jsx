const SummaryCards = ({ total, active, inactive }) => {
  const cards = [
    {
      label: "Total Employees",
      value: total,
      accent: "text-white",
    },
    {
      label: "Active",
      value: active,
      accent: "text-green-400",
    },
    {
      label: "Inactive",
      value: inactive,
      accent: "text-red-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-xl bg-zinc-950 border border-zinc-800 p-5 flex flex-col gap-2"
        >
          <span className="text-sm text-zinc-400">
            {card.label}
          </span>
          <span
            className={`text-3xl font-semibold ${card.accent}`}
          >
            {card.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
