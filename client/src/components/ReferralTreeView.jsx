function TreeNode({ node }) {
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="ml-6 border-l-2 border-gray-700 pl-4">
      <div className="flex items-center gap-2 py-1">
        <span className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="text-sm text-gray-200">{node.user}</span>
        <span className="text-xs text-gray-500">({node.referralCode})</span>
      </div>
      {hasChildren &&
        node.children.map((child, i) => <TreeNode key={i} node={child} />)}
    </div>
  );
}

export default function ReferralTreeView({ tree }) {
  if (!tree) {
    return (
      <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
        <h3 className="text-sm font-medium text-gray-300 mb-4">Referral Tree</h3>
        <p className="text-gray-500 text-sm">No referral data</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <h3 className="text-sm font-medium text-gray-300 mb-4">Referral Tree</h3>
      <TreeNode node={tree} />
    </div>
  );
}
