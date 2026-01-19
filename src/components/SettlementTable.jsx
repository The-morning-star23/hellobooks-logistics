const transactions = [
  { id: "INV-901", carrier: "BlueDart Express", route: "DEL-MUM", amount: "₹12,500", status: "Verified", aiScore: "99%" },
  { id: "INV-902", carrier: "SafeCargo Ltd", route: "JHR-KOL", amount: "₹8,200", status: "Flagged", aiScore: "64%" },
  { id: "INV-903", carrier: "TransIndia", route: "BLR-HYD", amount: "₹15,000", status: "Processing", aiScore: "88%" },
];

export default function SettlementTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-400 text-xs uppercase tracking-wider border-b">
            <th className="pb-3 font-medium">Invoice ID</th>
            <th className="pb-3 font-medium">Carrier & Route</th>
            <th className="pb-3 font-medium">Amount</th>
            <th className="pb-3 font-medium">AI Match Score</th>
            <th className="pb-3 font-medium">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {transactions.map((t, i) => (
            <tr key={i} className="text-sm hover:bg-gray-50 transition-colors">
              <td className="py-4 font-medium text-blue-600">{t.id}</td>
              <td className="py-4">
                <div className="font-bold text-gray-900">{t.carrier}</div>
                <div className="text-xs text-gray-500">{t.route}</div>
              </td>
              <td className="py-4 font-semibold">{t.amount}</td>
              <td className="py-4">
                <div className="flex items-center gap-2">
                  <div className="w-16 bg-gray-200 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${parseInt(t.aiScore) > 80 ? 'bg-green-500' : 'bg-orange-500'}`} 
                      style={{ width: t.aiScore }}
                    ></div>
                  </div>
                  <span className="text-xs font-bold">{t.aiScore}</span>
                </div>
              </td>
              <td className="py-4">
                <button className={`px-3 py-1 rounded-md text-xs font-bold ${t.status === 'Flagged' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'}`}>
                  {t.status === 'Flagged' ? 'Review Discrepancy' : 'View Details'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}