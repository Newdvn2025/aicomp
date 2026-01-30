import React, { useState } from 'react';
import { Search, User, FileText, CheckCircle, Activity, Lock, Cpu, Users } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const StatusPage: React.FC = () => {
  const { t } = useLanguage();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [phone, setPhone] = useState('');
  const [idCard, setIdCard] = useState('');
  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if(phone && idCard) setIsLoggedIn(true);
  };

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-md mx-auto px-4">
        {!isLoggedIn ? (
          <div className="glass-card rounded-2xl shadow-xl border border-slate-800 p-8">
            <div className="text-center mb-8">
               <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700">
                  <Search className="w-8 h-8 text-ai-primary" />
               </div>
               <h1 className="text-2xl font-bold text-white font-display">报名查询</h1>
               <p className="text-slate-500 mt-2 text-sm font-mono">请输入报名信息查询状态</p>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">手机号码</label>
                <input 
                  type="tel" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="请输入手机号码"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:border-ai-primary focus:ring-1 focus:ring-ai-primary outline-none text-white transition-all font-mono"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">身份证号</label>
                <input 
                  type="text" 
                  value={idCard}
                  onChange={(e) => setIdCard(e.target.value)}
                  placeholder="请输入身份证号"
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:border-ai-primary focus:ring-1 focus:ring-ai-primary outline-none text-white transition-all font-mono"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-ai-primary text-slate-950 py-3 rounded-lg font-bold hover:bg-cyan-400 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)] font-mono"
              >
                查询状态
              </button>
            </form>
          </div>
        ) : (
          <div className="glass-card rounded-2xl shadow-xl border border-slate-800 overflow-hidden">
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-4 flex justify-between items-center border-b border-slate-700">
              <span className="font-bold text-white flex items-center gap-2 font-mono text-sm">
                <Activity className="w-4 h-4 text-ai-primary" /> 查询结果
              </span>
              <button onClick={() => setIsLoggedIn(false)} className="text-xs bg-slate-800 text-slate-400 px-3 py-1 rounded hover:bg-slate-700 border border-slate-700 transition-colors font-mono">退出</button>
            </div>
            
            <div className="p-6">
              <div className="flex items-center mb-8">
                <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mr-4 border border-ai-primary/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
                  <User className="w-8 h-8 text-ai-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white font-display">张三</h2>
                  <span className="inline-block bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs px-2 py-0.5 rounded mt-1 font-mono">审核状态：已通过</span>
                </div>
              </div>

              <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800 space-y-3 font-mono text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">赛道</span>
                  <span className="font-medium text-slate-200">学生组 - 团队</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">团队名称</span>
                  <span className="font-medium text-slate-200">AI先锋队</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">学校</span>
                  <span className="font-medium text-slate-200">科技大学</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">报名时间</span>
                  <span className="font-medium text-slate-200">2026-01-30 14:30</span>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-bold text-white mb-4 flex items-center text-sm font-mono">
                  <FileText className="w-4 h-4 mr-2 text-ai-secondary" /> 
                  赛事进度
                </h3>
                <div className="relative pl-4 border-l border-slate-800 ml-2 space-y-6">
                   <div className="relative">
                     <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-950 shadow-[0_0_10px_#10b981]"></div>
                     <p className="text-sm font-bold text-white">报名成功</p>
                     <p className="text-xs text-slate-500 mt-1 font-mono">请关注企业微信群消息</p>
                   </div>
                   <div className="relative opacity-50">
                     <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-slate-700 border-2 border-slate-950"></div>
                     <p className="text-sm font-medium text-slate-300">初赛启动</p>
                     <p className="text-xs text-slate-500 mt-1 font-mono">预计 2026-03-01</p>
                   </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-slate-800 text-center">
                 <p className="text-slate-500 text-xs mb-4">如有疑问，请联系赛事组委会</p>
                 <div className="w-32 h-32 bg-slate-200 mx-auto flex items-center justify-center text-slate-400 text-xs rounded-lg">
                   企业微信二维码
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatusPage;
