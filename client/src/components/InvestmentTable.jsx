export default function InvestmentTable({ data = [] }) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <h3 className="text-sm font-medium text-gray-300 mb-4">Investment History</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-gray-500 border-b border-gray-800">
              <th className="pb-2 font-medium">Amount</th>
              <th className="pb-2 font-medium">Plan</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Start Date</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && (
              <tr>
                <td colSpan={4} className="pt-4 text-gray-600">
                  No investments yet
                </td>
              </tr>
            )}
            {data.map((inv) => (
              <tr key={inv._id} className="border-b border-gray-800/50">
                <td className="py-3 text-white">${inv.amount?.toLocaleString()}</td>
                <td className="py-3 text-gray-300">{inv.planName}</td>
                <td className="py-3">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      inv.status === 'active'
                        ? 'bg-emerald-900/50 text-emerald-400'
                        : inv.status === 'completed'
                          ? 'bg-blue-900/50 text-blue-400'
                          : 'bg-red-900/50 text-red-400'
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td className="py-3 text-gray-400">
                  {new Date(inv.startDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
