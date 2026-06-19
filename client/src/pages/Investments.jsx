import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getInvestments, createInvestment } from '../api/investment';
import InvestmentTable from '../components/InvestmentTable';

export default function Investments() {
  const queryClient = useQueryClient();
  const [planName, setPlanName] = useState('Starter');
  const [amount, setAmount] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['investments'],
    queryFn: () => getInvestments({ limit: 50 }),
  });

  const mutation = useMutation({
    mutationFn: createInvestment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['investments'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      setAmount('');
    },
  });

  const handleCreate = (e) => {
    e.preventDefault();
    if (!amount) return;
    mutation.mutate({ planName, amount: parseFloat(amount) });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold text-white">Investments</h2>

      <form
        onSubmit={handleCreate}
        className="rounded-xl border border-gray-800 bg-gray-900 p-5 flex flex-wrap gap-4 items-end"
      >
        <div>
          <label className="text-xs text-gray-500 block mb-1">Plan</label>
          <select
            value={planName}
            onChange={(e) => setPlanName(e.target.value)}
            className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {['Starter', 'Growth', 'Premium', 'Elite'].map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs text-gray-500 block mb-1">Amount ($)</label>
          <input
            type="number"
            min="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            required
          />
        </div>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-500 transition disabled:opacity-50 cursor-pointer"
        >
          {mutation.isPending ? 'Creating...' : 'Invest'}
        </button>
        {mutation.isError && (
          <p className="text-sm text-red-400 w-full">
            {mutation.error?.response?.data?.error || 'Failed to create investment'}
          </p>
        )}
        {mutation.isSuccess && (
          <p className="text-sm text-emerald-400 w-full">Investment created successfully!</p>
        )}
      </form>

      {isLoading ? (
        <p className="text-gray-400">Loading investments...</p>
      ) : (
        <InvestmentTable data={data?.data?.investments || []} />
      )}
    </div>
  );
}
