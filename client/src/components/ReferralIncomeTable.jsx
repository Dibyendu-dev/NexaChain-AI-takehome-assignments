export default function ReferralIncomeTable({ data = [] }) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <h3 className="text-sm font-medium text-gray-300 mb-4">Referral Income</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-gray-500 border-b border-gray-800">
              <th className="pb-2 font-medium">Level</th>
              <th className="pb-2 font-medium">Amount</th>
              <th className="pb-2 font-medium">Source User</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && (
              <tr>
                <td colSpan={3} className="pt-4 text-gray-600">
                  No referral income yet
                </td>
              </tr>
            )}
            {data.map((row) => (
              <tr key={row._id} className="border-b border-gray-800/50">
                <td className="py-3">
                  <span className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-amber-900/50 text-amber-400">
                    Level {row.level}
                  </span>
                </td>
                <td className="py-3 text-emerald-400">+${row.incomeAmount?.toLocaleString()}</td>
                <td className="py-3 text-gray-400">
                  {row.sourceUserId?.fullName || row.sourceUserId?.email || 'Unknown'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
