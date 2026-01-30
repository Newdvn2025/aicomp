import React, { useState } from 'react';
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { 
  Users, TrendingUp, Activity, 
  MapPin, Clock,
  ArrowUpRight, Download, Layers, Search
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const trendData = [
  { date: '03-10', count: 45 },
  { date: '03-11', count: 52 },
  { date: '03-12', count: 38 },
  { date: '03-13', count: 65 },
  { date: '03-14', count: 88 },
  { date: '03-15', count: 120 },
  { date: '03-16', count: 95 },
];

const distData = [
  { name: '学生组', value: 342 },
  { name: '医生组', value: 128 },
];

const orgData = [
  { name: '北京大学', value: 32 },
  { name: '清华大学', value: 28 },
  { name: '复旦大学', value: 25 },
  { name: '协和医学院', value: 22 },
  { name: '中山医院', value: 18 },
];

// Mock Registrations Data
const mockRegistrations = [
  { id: 1, name: '王晓明', group: '学生', org: '北京大学', major: '生物医学', phone: '138****0001', email: 'xm.wang@pku.edu.cn', time: '2026-03-16 10:20' },
  { id: 2, name: '李瑞', group: '医生', org: '协和医院', major: '心内科', phone: '139****1234', email: 'rui.li@pumch.cn', time: '2026-03-16 09:15' },
  { id: 3, name: 'Sarah Johnson', group: '学生', org: 'Tsinghua University', major: 'AI Engineering', phone: '155****8888', email: 's.johnson@tsinghua.edu.cn', time: '2026-03-15 18:40' },
  { id: 4, name: '陈志平', group: '医生', org: '中山医院', major: '胸外科', phone: '137****5566', email: 'zp.chen@zs-hospital.sh.cn', time: '2026-03-15 16:22' },
  { id: 5, name: '张萌', group: '学生', org: '复旦大学', major: '基础医学', phone: '186****9900', email: 'm.zhang@fudan.edu.cn', time: '2026-03-15 14:10' },
  { id: 6, name: '刘和才', group: '医生', org: '华西医院', major: '神经外科', phone: '131****2233', email: 'hc.liu@huaxi.edu.cn', time: '2026-03-14 11:05' },
  { id: 7, name: '赵婉婷', group: '学生', org: '上海交大', major: '生命科学', phone: '135****4455', email: 'wt.zhao@sjtu.edu.cn', time: '2026-03-14 08:50' },
];

const COLORS = ['#06b6d4', '#8b5cf6', '#f43f5e', '#fbbf24', '#10b981'];

const AdminDashboard: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGroup, setFilterGroup] = useState('ALL');

  const filteredRegistrations = mockRegistrations.filter(reg => {
    const matchesSearch = reg.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          reg.org.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          reg.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGroup = filterGroup === 'ALL' || (filterGroup === 'STUDENT' ? reg.group === '学生' : reg.group === '医生');
    return matchesSearch && matchesGroup;
  });

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white font-display flex items-center gap-3">
              <Activity className="w-8 h-8 text-ai-primary" />
              {t('admin.title')}
            </h1>
            <p className="text-slate-500 font-mono text-sm mt-1">{t('admin.subtitle')}</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-slate-300 hover:text-white transition-colors text-sm font-mono">
              <Download className="w-4 h-4" /> 导出 CSV
            </button>
            <div className="flex items-center gap-2 px-4 py-2 bg-ai-primary/10 border border-ai-primary/20 rounded-lg text-ai-primary text-sm font-mono">
              <span className="w-2 h-2 bg-ai-primary rounded-full animate-pulse"></span>
              系统在线
            </div>
          </div>
        </div>

        {/* Top Metrics Cards - Removed "Pending Audit" */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {[
            { label: t('admin.metric.total'), value: '470', sub: '较上周 +12%', icon: Users, color: 'text-ai-primary', bg: 'bg-ai-primary/10' },
            { label: t('admin.metric.today'), value: '95', sub: '高流量时段', icon: TrendingUp, color: 'text-ai-secondary', bg: 'bg-ai-secondary/10' },
            { label: '平均提交时长', value: '4m 20s', sub: '流程已优化', icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
          ].map((m, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl border border-slate-800 relative overflow-hidden group">
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <p className="text-slate-500 text-[10px] font-mono mb-1 uppercase tracking-widest">{m.label}</p>
                  <h3 className="text-3xl font-bold text-white font-display tracking-tight">{m.value}</h3>
                  <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1 font-mono">
                    <ArrowUpRight className="w-3 h-3 text-emerald-400" /> {m.sub}
                  </p>
                </div>
                <div className={`p-3 rounded-xl ${m.bg} ${m.color}`}>
                  <m.icon className="w-6 h-6" />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 opacity-5 group-hover:opacity-10 transition-opacity">
                <m.icon className="w-24 h-24" />
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Main Trend Chart */}
          <div className="lg:col-span-2 glass-card p-6 rounded-2xl border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-6 font-display flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-ai-primary" /> {t('admin.chart.trend')}
            </h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontFamily: 'monospace'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', background: '#020617', border: '1px solid #1e293b', color: '#fff' }}
                  />
                  <Line type="monotone" dataKey="count" stroke="#06b6d4" strokeWidth={3} dot={{ r: 4, fill: '#06b6d4' }} activeDot={{ r: 8, fill: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pie Distribution */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800">
            <h3 className="text-lg font-bold text-white mb-6 font-display flex items-center gap-2">
              <Layers className="w-5 h-5 text-ai-secondary" /> {t('admin.chart.dist')}
            </h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {distData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: '12px', background: '#020617', border: '1px solid #1e293b' }} />
                  <Legend verticalAlign="bottom" height={36} formatter={(value) => <span className="text-slate-400 text-xs font-mono">{value}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Detailed Registration List Table - Removed Status & Actions */}
        <div className="glass-card rounded-2xl border border-slate-800 overflow-hidden">
          <div className="p-6 border-b border-slate-800 bg-slate-900/40 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
              <Layers className="w-5 h-5 text-ai-primary" /> {t('admin.table.list')}
            </h3>
            
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={t('admin.search.placeholder')}
                  className="pl-10 pr-4 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white focus:border-ai-primary outline-none transition-all w-full sm:w-64"
                />
              </div>

              {/* Filter */}
              <select 
                value={filterGroup}
                onChange={(e) => setFilterGroup(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-sm text-slate-400 focus:border-ai-primary outline-none"
              >
                <option value="ALL">{t('admin.filter.all')}</option>
                <option value="STUDENT">{t('group.student')}</option>
                <option value="DOCTOR">{t('group.doctor')}</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm font-mono border-collapse">
              <thead className="text-slate-500 bg-slate-900/20">
                <tr>
                  <th className="py-4 px-6 font-bold uppercase tracking-wider text-[10px]">{t('admin.table.name')}</th>
                  <th className="py-4 px-6 font-bold uppercase tracking-wider text-[10px]">{t('admin.table.group')}</th>
                  <th className="py-4 px-6 font-bold uppercase tracking-wider text-[10px]">{t('admin.table.org')}</th>
                  <th className="py-4 px-6 font-bold uppercase tracking-wider text-[10px]">{t('admin.table.major')}</th>
                  <th className="py-4 px-6 font-bold uppercase tracking-wider text-[10px]">{t('admin.table.phone')} / {t('admin.table.email')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredRegistrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-ai-primary/5 transition-colors group">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-white border border-slate-700">
                          {reg.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-white font-bold">{reg.name}</p>
                          <p className="text-[10px] text-slate-500">{reg.time}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-widest ${reg.group === '学生' ? 'bg-ai-primary/10 text-ai-primary border border-ai-primary/20' : 'bg-ai-secondary/10 text-ai-secondary border border-ai-secondary/20'}`}>
                        {reg.group === '学生' ? '学生组' : '医生组'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-300 font-medium">{reg.org}</td>
                    <td className="py-4 px-6 text-slate-400">{reg.major}</td>
                    <td className="py-4 px-6">
                      <p className="text-slate-300 text-xs">{reg.phone}</p>
                      <p className="text-slate-500 text-[10px]">{reg.email}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination (Visual only) */}
          <div className="p-4 bg-slate-900/20 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500 font-mono">
            <span>显示 {filteredRegistrations.length} 条，共 470 条记录</span>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-slate-800 rounded hover:bg-slate-800 disabled:opacity-30" disabled>上一页</button>
              <button className="px-3 py-1 bg-ai-primary/20 text-ai-primary border border-ai-primary/30 rounded">1</button>
              <button className="px-3 py-1 border border-slate-800 rounded hover:bg-slate-800">2</button>
              <button className="px-3 py-1 border border-slate-800 rounded hover:bg-slate-800">3</button>
              <button className="px-3 py-1 border border-slate-800 rounded hover:bg-slate-800">下一页</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;