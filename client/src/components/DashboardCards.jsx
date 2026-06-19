const cards = [
  { label: 'Total Investments', key: 'totalInvestments', prefix: '$' },
  { label: 'Wallet Balance', key: 'walletBalance', prefix: '$' },
  { label: 'Total ROI', key: 'totalROI', prefix: '$' },
  { label: 'Total Referral Income', key: 'totalLevelIncome', prefix: '$' },
];

export default function DashboardCards({ data }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.key}
          className="rounded-xl border border-gray-800 bg-gray-900 p-5"
        >
          <p className="text-sm text-gray-400">{card.label}</p>
          <p className="text-2xl font-semibold text-white mt-1">
            {card.prefix}
            {(data?.[card.key] ?? 0).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}
