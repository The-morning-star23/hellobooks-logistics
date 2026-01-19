import { Fuel, Truck, TrendingUp, Cpu } from 'lucide-react';

const metrics = [
  { title: "Avg. Fuel Cost/Mile", value: "₹12.40", icon: <Fuel className="text-orange-500"/>, change: "+2%" },
  { title: "Active Fleet Units", value: "42/50", icon: <Truck className="text-blue-500"/>, change: "Optimal" },
  { title: "Net Margin (Route: DEL-MUM)", value: "18.4%", icon: <TrendingUp className="text-green-500"/>, change: "+5.2%" },
  { title: "AI Audit Accuracy", value: "99.2%", icon: <Cpu className="text-purple-500"/>, change: "Learning" },
];

export default function MetricCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4">
      {metrics.map((m, i) => (
        <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <div className="p-2 bg-gray-50 rounded-lg">{m.icon}</div>
            <span className={`text-xs font-bold ${m.change.includes('+') ? 'text-green-500' : 'text-blue-500'}`}>
              {m.change}
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-medium">{m.title}</h3>
          <p className="text-2xl font-bold text-gray-900">{m.value}</p>
        </div>
      ))}
    </div>
  );
}