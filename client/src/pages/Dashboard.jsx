import { useQuery } from '@tanstack/react-query';
import { getDashboard } from '../api/dashboard';
import { getInvestments } from '../api/investment';
import { getROIHistory } from '../api/history';
import DashboardCards from '../components/DashboardCards';
import { EarningsTrend, IncomeDistribution } from '../components/DashboardCharts';
import InvestmentTable from '../components/InvestmentTable';
import ROIHistoryTable from '../components/ROIHistoryTable';

export default function Dashboard() {
  const dashboard = useQuery({ queryKey: ['dashboard'], queryFn: getDashboard });
  const investments = useQuery({ queryKey: ['investments'], queryFn: () => getInvestments({ limit: 5 }) });
  const roiHistory = useQuery({ queryKey: ['roi-history'], queryFn: () => getROIHistory({ limit: 5 }) });

  const isLoading = dashboard.isLoading || investments.isLoading || roiHistory.isLoading;
  const isError = dashboard.isError || investments.isError || roiHistory.isError;

  if (isLoading) return <p className="text-gray-400">Loading dashboard...</p>;
  if (isError) return <p className="text-red-400">Failed to load dashboard data</p>;

  const dashData = dashboard.data?.data;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <h2 className="text-xl font-semibold text-white">Dashboard</h2>
      <DashboardCards data={dashData} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EarningsTrend data={roiHistory.data?.data?.history?.map((h) => ({
          date: h.roiDate,
          amount: h.roiAmount,
        })) || []} />
        <IncomeDistribution
          roi={dashData?.totalROI || 0}
          referral={dashData?.totalLevelIncome || 0}
        />
      </div>

      <InvestmentTable data={investments.data?.data?.investments || []} />
      <ROIHistoryTable data={roiHistory.data?.data?.history || []} />
    </div>
  );
}
