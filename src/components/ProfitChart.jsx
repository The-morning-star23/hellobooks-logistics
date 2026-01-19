import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { route: 'DEL-MUM', revenue: 45000, cost: 32000 },
  { route: 'KOL-BLR', revenue: 52000, cost: 48000 },
  { route: 'JHR-MAA', revenue: 38000, cost: 25000 },
  { route: 'PUN-DEL', revenue: 61000, cost: 55000 },
];

export default function ProfitChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart 
        data={data}
        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis 
          dataKey="route" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#64748b', fontSize: 12 }}
          dy={10}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#64748b', fontSize: 12 }}
        />
        <Tooltip 
          cursor={{ fill: '#f8fafc' }}
          contentStyle={{ 
            borderRadius: '12px', 
            border: 'none', 
            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' 
          }}
        />
        <Legend verticalAlign="top" align="right" iconType="circle" height={36}/>
        <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Revenue (₹)" barSize={40} />
        <Bar dataKey="cost" fill="#e2e8f0" radius={[4, 4, 0, 0]} name="Cost (₹)" barSize={40} />
      </BarChart>
    </ResponsiveContainer>
  );
}