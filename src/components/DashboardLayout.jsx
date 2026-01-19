import { 
  LayoutDashboard, 
  Truck, 
  Receipt, 
  MessageSquareCode, 
  Settings, 
  Bell, 
  Search,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import MetricCards from './MetricCards';
import ProfitChart from './ProfitChart';
import SettlementTable from './SettlementTable';

export default function DashboardLayout() {
  return (
    <div className="flex h-screen bg-[#f8fafc] font-sans text-slate-900">
      {/* Sidebar - Logistics Focused */}
      <aside className="w-64 bg-[#0f172a] text-white flex flex-col shadow-xl">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Truck size={22} className="text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Hello<span className="text-blue-400">Logistics</span>
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <p className="text-[10px] uppercase font-bold text-slate-500 px-3 mb-2 tracking-widest">Main Menu</p>
          <NavItem icon={<LayoutDashboard size={18}/>} label="Fleet Dashboard" active />
          <NavItem icon={<Receipt size={18}/>} label="Freight Invoices" />
          <NavItem icon={<Truck size={18}/>} label="Carrier Settlements" />
          
          <p className="text-[10px] uppercase font-bold text-slate-500 px-3 mt-6 mb-2 tracking-widest">AI Intelligence</p>
          <NavItem icon={<MessageSquareCode size={18}/>} label="AI Auditor" />
          <NavItem icon={<ShieldCheck size={18}/>} label="Tax Compliance" />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <NavItem icon={<Settings size={18}/>} label="Settings" />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden min-h-0">
        {/* Top Navigation Bar */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-8 shadow-sm">
          <div className="relative w-96">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <Search size={16} />
            </span>
            <input 
              type="text" 
              className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-md bg-slate-50 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" 
              placeholder="Search Invoices, Trucks, or Routes..."
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                AI Processing Active
              </span>
              <span className="text-[10px] text-slate-400">Last Sync: Just now</span>
            </div>
            <div className="relative cursor-pointer text-slate-500 hover:text-blue-600">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">3</span>
            </div>
            <div className="flex items-center gap-3 pl-4 border-l">
              <div className="text-right">
                <p className="text-sm font-bold">Admin Portal</p>
                <p className="text-[10px] text-slate-500">Logistics Manager</p>
              </div>
              <div className="w-10 h-10 bg-slate-200 rounded-full border-2 border-white shadow-sm overflow-hidden bg-gradient-to-tr from-blue-500 to-blue-700"></div>
            </div>
          </div>
        </header>

        {/* Dynamic Dashboard Body */}
        <section className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Operational Overview</h1>
              <p className="text-slate-500 text-sm">Real-time financial tracking for your fleet and carriers.</p>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-md flex items-center gap-2">
              New Freight Invoice <ChevronRight size={16} />
            </button>
          </div>

          <MetricCards />
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8 min-h-0 flex-1">
            {/* Table Area (Customized for Logistics) */}
            <div className="lg:col-span-2 space-y-8 min-h-0 flex-1 flex flex-col">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg">Route Profitability Analysis</h3>
                  <select className="text-xs bg-slate-50 border p-1 rounded font-medium">
                    <option>This Month</option>
                    <option>Last 3 Months</option>
                  </select>
                </div>
                <ProfitChart />
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg">Carrier Audit Feed</h3>
                  <button className="text-blue-600 text-xs font-bold hover:underline">Download Report</button>
                </div>
                <SettlementTable />
              </div>
            </div>

            {/* AI Assistant Panel */}
            <div className="space-y-6">
              <div className="bg-[#1e293b] text-white rounded-2xl p-6 shadow-xl border border-slate-700 relative overflow-hidden">
                {/* Decorative Background Element */}
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
                
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2 relative z-10">
                  <MessageSquareCode size={22} className="text-blue-400"/> 
                  Logistics Copilot
                </h3>
                
                <div className="space-y-4 relative z-10">
                  <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 backdrop-blur-sm">
                    <p className="text-[10px] text-orange-400 uppercase font-bold mb-1 tracking-tighter">Smart Alert</p>
                    <p className="text-sm leading-relaxed">Invoice <span className="text-blue-300">#INV-902</span> has a fuel discrepancy. The carrier charged for 450L but the truck log shows 410L.</p>
                  </div>
                  
                  <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 backdrop-blur-sm">
                    <p className="text-[10px] text-green-400 uppercase font-bold mb-1 tracking-tighter">Tax Optimization</p>
                    <p className="text-sm leading-relaxed">You can claim an additional <span className="font-bold italic">₹4,200</span> in ITC for interstate tolls on the DEL-MUM route.</p>
                  </div>

                  <div className="pt-2">
                    <button className="w-full py-3 bg-blue-500 hover:bg-blue-400 rounded-xl text-sm font-bold transition-all shadow-lg active:scale-95">
                      Verify All Settlements
                    </button>
                    <p className="text-center text-[10px] text-slate-500 mt-3 italic">AI is learning from your manual overrides.</p>
                  </div>
                </div>
              </div>

              {/* Quick Action Card */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
                <h4 className="font-bold text-sm mb-2 text-blue-100">Monthly Target</h4>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-2xl font-bold">₹8.4L / 10L</span>
                  <span className="text-xs font-medium">84%</span>
                </div>
                <div className="w-full bg-blue-900/40 h-2 rounded-full overflow-hidden">
                  <div className="bg-white h-full rounded-full" style={{ width: '84%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group ${
      active 
      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' 
      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}>
      <span className={`${active ? 'text-white' : 'group-hover:text-blue-400'}`}>{icon}</span>
      <span className="text-sm font-semibold">{label}</span>
      {active && <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></div>}
    </div>
  );
}