import { useQuery } from '@tanstack/react-query';
import { getDirectReferrals, getReferralTree } from '../api/referral';
import { getROIHistory, getReferralIncomeHistory } from '../api/history';
import ReferralIncomeTable from '../components/ReferralIncomeTable';
import ReferralTreeView from '../components/ReferralTreeView';
import ROIHistoryTable from '../components/ROIHistoryTable';

export default function Referrals() {
  const referrals = useQuery({ queryKey: ['direct-referrals'], queryFn: getDirectReferrals });
  const tree = useQuery({ queryKey: ['referral-tree'], queryFn: getReferralTree });
  const roiHistory = useQuery({ queryKey: ['roi-history'], queryFn: () => getROIHistory({ limit: 20 }) });

  const isLoading = referrals.isLoading || tree.isLoading || roiHistory.isLoading;

  if (isLoading) return <p className="text-gray-400">Loading referrals...</p>;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <h2 className="text-xl font-semibold text-white">Referrals</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
          <h3 className="text-sm font-medium text-gray-300 mb-4">
            Direct Referrals ({referrals.data?.data?.length || 0})
          </h3>
          {referrals.data?.data?.length === 0 ? (
            <p className="text-gray-500 text-sm">No direct referrals yet</p>
          ) : (
            <ul className="space-y-2">
              {referrals.data?.data?.map((ref) => (
                <li key={ref._id} className="flex items-center justify-between text-sm">
                  <span className="text-gray-200">{ref.fullName}</span>
                  <span className="text-gray-500">{ref.referralCode}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <ReferralTreeView tree={tree.data?.data} />
      </div>

      <ROIHistoryTable data={roiHistory.data?.data?.history || []} />
    </div>
  );
}
