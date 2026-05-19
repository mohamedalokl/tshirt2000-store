import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { statsAPI } from '../../services/api';
import { FiPackage, FiShoppingBag, FiUsers, FiDollarSign, FiClock } from 'react-icons/fi';

const statusColors = {
  pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20', 
  confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20', 
  shipped: 'bg-purple-500/10 text-purple-400 border-purple-500/20', 
  delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', 
  rejected: 'bg-rose-500/10 text-rose-400 border-rose-500/20'
};

const Dashboard = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    statsAPI.get().then(({ data }) => { if (data.success) setStats(data.stats); }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-96 gap-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-slate-800 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-t-red-500 rounded-full animate-spin"></div>
      </div>
      <p className="text-xs font-medium tracking-widest text-slate-500 uppercase animate-pulse">Loading Metrics...</p>
    </div>
  );

  const cards = [
    { icon: FiDollarSign, label: t('admin.totalRevenue'),  value: `${(stats?.totalRevenue || 0).toLocaleString()} EGP`, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.05)]' },
    { icon: FiPackage,    label: t('admin.totalOrders'),   value: stats?.totalOrders || 0,   color: 'text-blue-400',    bg: 'bg-blue-500/10 border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.05)]' },
    { icon: FiShoppingBag,label: t('admin.totalProducts'), value: stats?.totalProducts || 0, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.05)]' },
    { icon: FiUsers,      label: t('admin.customers'),     value: stats?.totalUsers || 0,    color: 'text-cyan-400',    bg: 'bg-cyan-500/10 border-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.05)]' },
    { icon: FiClock,      label: t('admin.pendingOrders'), value: stats?.pendingOrders || 0, color: 'text-amber-400',   bg: 'bg-amber-500/10 border-amber-500/20 shadow-[0_0_20px_rgba(245,158,11,0.05)]' },
  ];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-200 p-1 sm:p-4 md:p-6 antialiased">
      
      {/* Decorative Top Glow */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[250px] bg-gradient-to-r from-red-600/10 to-blue-600/5 blur-[120px] pointer-events-none rounded-full"></div>

      {/* Header Section */}
      <div className="mb-10 relative z-10 flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-900 pb-6 gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
            {t('admin.dashboard')}
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1.5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            {t('admin.overview')}
          </p>
        </div>
        
        {/* Dynamic Live Date Badge */}
        <div className="self-start md:self-auto px-4 py-2 rounded-xl bg-slate-900/60 border border-slate-800 text-xs font-semibold text-slate-400 backdrop-blur-md">
          {new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' })}
        </div>
      </div>

      {/* Analytics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mb-10 relative z-10">
        {cards.map((c, i) => (
          <div 
            key={i} 
            className="relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 backdrop-blur-xl transition-all duration-300 group hover:-translate-y-1 hover:border-slate-700 hover:bg-slate-900/60 hover:shadow-[0_15px_30px_-10px_rgba(0,0,0,0.5)] animate-fade-in" 
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            {/* Ambient Background Hover Glow */}
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-slate-800/10 rounded-full blur-xl group-hover:bg-slate-700/20 transition-all duration-500"></div>

            <div className="flex justify-between items-start mb-4">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">{c.label}</p>
              <div className={`w-10 h-10 rounded-xl ${c.bg} border flex items-center justify-center transition-transform group-hover:scale-110 duration-300`}>
                <c.icon className={`w-5 h-5 ${c.color}`} />
              </div>
            </div>
            
            <p className="text-2xl font-black text-white tracking-tight tabular-nums group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all">
              {c.value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Orders Table Section */}
      <div className="relative z-10 rounded-2xl border border-slate-800/80 bg-slate-900/20 backdrop-blur-xl shadow-2xl overflow-hidden">
        
        {/* Table Header Wrapper */}
        <div className="p-6 border-b border-slate-800/60 bg-slate-900/40 flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-white tracking-tight">{t('admin.recentOrders')}</h2>
            <p className="text-xs text-slate-500 font-medium">Real-time update of incoming store requests</p>
          </div>
          <span className="px-2.5 py-1 text-[10px] font-bold text-slate-400 bg-slate-800 border border-slate-700 rounded-md uppercase tracking-widest">
            Live Table
          </span>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-800/50 bg-slate-950/20">
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">{t('admin.orderHash')}</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">{t('admin.customer')}</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">{t('admin.total')}</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">{t('admin.status')}</th>
                <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-500">{t('admin.date')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900 bg-slate-900/10">
              {stats?.recentOrders?.map(order => (
                <tr key={order._id} className="group hover:bg-slate-900/40 transition-colors duration-200">
                  <td className="p-4 text-sm font-mono font-medium text-slate-400 group-hover:text-white transition-colors">
                    <span className="text-slate-600 font-sans mr-0.5">#</span>
                    {order.orderNumber}
                  </td>
                  <td className="p-4 text-sm font-semibold text-white">
                    {order.user?.name || <span className="text-slate-600 font-normal italic">N/A</span>}
                  </td>
                  <td className="p-4 text-sm font-bold text-white group-hover:text-red-400 transition-colors tabular-nums">
                    {order.grandTotal?.toLocaleString()} <span className="text-[10px] text-slate-500 font-medium">EGP</span>
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold tracking-wide border uppercase scale-95 origin-left ${statusColors[order.status] || 'bg-slate-800 text-slate-400 border-slate-700'}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4 text-xs font-medium text-slate-500 group-hover:text-slate-400 transition-colors">
                    {new Date(order.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                </tr>
              ))}
              
              {/* Empty State Look */}
              {(!stats?.recentOrders || stats.recentOrders.length === 0) && (
                <tr>
                  <td colSpan="5" className="p-16 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <div className="p-3 bg-slate-900 rounded-full text-slate-600 border border-slate-800">
                        <FiPackage className="w-6 h-6" />
                      </div>
                      <p className="text-sm font-semibold text-slate-400 mt-2">{t('admin.noOrders')}</p>
                      <p className="text-xs text-slate-600">When orders arrive, they will appear right here.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;