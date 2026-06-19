export default function ROIHistoryTable({ data = [] }) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <h3 className="text-sm font-medium text-gray-300 mb-4">ROI History</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="text-gray-500 border-b border-gray-800">
              <th className="pb-2 font-medium">Date</th>
              <th className="pb-2 font-medium">ROI Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.length === 0 && (
              <tr>
                <td colSpan={2} className="pt-4 text-gray-600">
                  No ROI history yet
                </td>
              </tr>
            )}
            {data.map((row) => (
              <tr key={row._id} className="border-b border-gray-800/50">
                <td className="py-3 text-gray-400">{row.roiDate}</td>
                <td className="py-3 text-emerald-400">+${row.roiAmount?.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
