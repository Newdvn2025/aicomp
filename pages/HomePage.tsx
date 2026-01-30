import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Trophy, Users, HelpCircle, 
  ArrowRight, FileText, Activity, Clock,
  Microscope, GraduationCap, Stethoscope, Lightbulb,
  Cpu, Zap, BrainCircuit, Scan, Atom, Crown, Gavel, ShieldCheck, Scale,
  Watch, Ticket, Share2, Camera, Gift, Presentation
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useLanguage } from '../contexts/LanguageContext';

const CountdownTimer = () => {
  const { t } = useLanguage();
  const targetDate = new Date('2026-05-16T09:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState<{days: number, hours: number, minutes: number, seconds: number}>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="flex gap-2 sm:gap-6 justify-center mt-10">
      {[
        { label: t('time.days'), value: timeLeft.days },
        { label: t('time.hours'), value: timeLeft.hours },
        { label: t('time.mins'), value: timeLeft.minutes },
        { label: t('time.secs'), value: timeLeft.seconds },
      ].map((item, idx) => (
        <div key={idx} className="flex flex-col items-center">
          <div className="glass-card bg-slate-900/40 p-3 w-16 md:w-24 text-center rounded-lg border border-ai-primary/20 relative overflow-hidden group">
            <span className="text-2xl md:text-4xl font-mono font-bold text-white block text-glow">
              {String(item.value).padStart(2, '0')}
            </span>
          </div>
          <span className="text-ai-primary/60 font-mono text-[10px] md:text-xs mt-2 tracking-widest">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const TimelineItem = ({ date, title, desc, align = 'left', active = false }: { date: string, title: string, desc: string, align?: 'left' | 'right', active?: boolean }) => (
  <div className={`flex flex-col md:flex-row gap-6 md:gap-0 items-center justify-between w-full mb-12 relative z-10 group`}>
    {/* Connector Line (Desktop) */}
    <div className={`hidden md:block absolute top-1/2 left-1/2 w-1/2 h-px bg-slate-800 -z-10 ${align === 'right' ? 'origin-left' : 'origin-right -translate-x-full'}`}></div>
    
    <div className={`w-full md:w-5/12 ${align === 'right' ? 'md:order-1 text-right' : 'md:order-3 text-left'}`}>
      <div className={`p-6 rounded-xl border transition-all duration-300 relative overflow-hidden glass-card
        ${active 
          ? 'border-ai-primary/50 shadow-[0_0_20px_rgba(6,182,212,0.1)]' 
          : 'border-slate-800 hover:border-slate-600'}
      `}>
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <Clock className="w-16 h-16 text-white" />
        </div>
        <h4 className={`font-bold text-lg mb-1 ${active ? 'text-ai-primary' : 'text-slate-200'}`}>{title}</h4>
        <p className="text-slate-400 text-sm font-mono">{date}</p>
        <p className="text-slate-500 mt-3 text-sm leading-relaxed">{desc}</p>
      </div>
    </div>
    
    <div className="md:w-2/12 flex justify-center md:order-2 relative">
      <div className={`w-4 h-4 rounded-full border-2 z-10 transition-all duration-300
        ${active 
          ? 'bg-ai-primary border-ai-primary shadow-[0_0_15px_#06b6d4] scale-125' 
          : 'bg-slate-950 border-slate-600 group-hover:border-slate-400'}
      `}></div>
    </div>
    
    <div className="w-full md:w-5/12 md:order-3"></div>
  </div>
);

const StatsSection = () => {
  const { t } = useLanguage();
  const data = [
    { name: t('stats.student'), value: 342, color: '#06b6d4' },
    { name: t('stats.doctor'), value: 128, color: '#8b5cf6' },
    { name: t('stats.team'), value: 85, color: '#10b981' },
  ];

  return (
    <div className="glass-card rounded-2xl p-6 h-full relative overflow-hidden group">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-white flex items-center font-display">
          <Activity className="w-5 h-5 mr-2 text-ai-primary" />
          <span className="tracking-wide">{t('stats.title')}</span>
        </h3>
        <span className="flex items-center text-xs text-emerald-400 font-mono">
          <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 animate-pulse"></span>
          实时
        </span>
      </div>

      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12, fontFamily: 'monospace'}} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
            <Tooltip 
              cursor={{fill: 'rgba(255,255,255,0.05)'}}
              contentStyle={{ borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: '#020617', color: '#fff' }}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} style={{ filter: `drop-shadow(0 0 8px ${entry.color}aa)` }} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="grid grid-cols-3 gap-2 mt-6">
        <div className="bg-slate-950/50 rounded-lg p-2 border border-slate-800 text-center">
          <p className="text-slate-500 text-[10px] font-mono mb-1">{t('stats.student')}</p>
          <p className="text-xl font-bold text-white font-display">340<span className="text-ai-primary text-xs">+</span></p>
        </div>
        <div className="bg-slate-950/50 rounded-lg p-2 border border-slate-800 text-center">
          <p className="text-slate-500 text-[10px] font-mono mb-1">{t('stats.doctor')}</p>
          <p className="text-xl font-bold text-white font-display">120<span className="text-ai-secondary text-xs">+</span></p>
        </div>
        <div className="bg-slate-950/50 rounded-lg p-2 border border-slate-800 text-center">
          <p className="text-slate-500 text-[10px] font-mono mb-1">{t('stats.team')}</p>
          <p className="text-xl font-bold text-white font-display">80<span className="text-emerald-500 text-xs">+</span></p>
        </div>
      </div>
    </div>
  );
};

const NewsSection = () => {
  const { t } = useLanguage();
  const news = [
    { date: '2026-03-01', title: '大赛报名正式启动，欢迎全国高校与医院踊跃参与！', tag: '公告', color: 'text-ai-accent' },
    { date: '2026-02-15', title: '"科研发现"概念片发布：未至之境', tag: '新闻', color: 'text-ai-primary' },
    { date: '2026-01-20', title: '菁易科研AI工具全功能介绍与使用指南', tag: '指南', color: 'text-emerald-400' },
  ];

  return (
    <div className="glass-card rounded-2xl p-6 h-full flex flex-col">
      <h3 className="text-lg font-bold text-white mb-6 flex items-center font-display">
        <Zap className="w-5 h-5 mr-2 text-yellow-400" />
        <span className="tracking-wide">{t('news.title')}</span>
      </h3>
      <div className="space-y-4 flex-grow">
        {news.map((item, idx) => (
          <div key={idx} className="group cursor-pointer p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-slate-800">
            <div className="flex justify-between items-start mb-2">
              <span className={`text-[10px] font-mono border ${item.color.replace('text', 'border')} ${item.color} px-1.5 rounded opacity-80`}>
                {item.tag}
              </span>
              <span className="text-slate-500 text-xs font-mono">{item.date}</span>
            </div>
            <h4 className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors line-clamp-2">
              {item.title}
            </h4>
          </div>
        ))}
      </div>
      <button className="w-full mt-4 py-3 border border-slate-700 text-slate-400 text-sm hover:text-white hover:border-slate-500 rounded-lg transition-all flex items-center justify-center group font-mono">
        {t('news.view_all')} <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

const JurySection = () => {
  const { t } = useLanguage();
  return (
    <div className="glass-card rounded-2xl p-8 md:p-10 border border-slate-800 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-slate-800/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      
      <div className="text-center mb-12 relative z-10">
        <h2 className="text-3xl font-bold text-white mb-3 font-display flex items-center justify-center gap-3">
          <Scale className="w-8 h-8 text-ai-primary" />
          {t('jury.title')}
        </h2>
        <p className="text-slate-400 text-sm font-mono tracking-wide uppercase">{t('jury.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {/* Committee */}
        <div className="group relative">
          <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
          <div className="bg-slate-950/60 p-6 rounded-xl border border-slate-700 h-full hover:border-yellow-500/50 transition-all group-hover:-translate-y-1">
            <div className="w-12 h-12 rounded-lg bg-yellow-500/10 flex items-center justify-center mb-6 border border-yellow-500/20 text-yellow-500 group-hover:scale-110 transition-transform">
              <Crown className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{t('jury.role.1')}</h3>
            <p className="text-xs text-yellow-500 font-mono mb-4">{t('jury.count.1')}</p>
            <p className="text-slate-400 text-sm leading-relaxed">{t('jury.desc.1')}</p>
          </div>
        </div>

        {/* Panel */}
        <div className="group relative">
           <div className="absolute inset-0 bg-gradient-to-b from-ai-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
           <div className="bg-slate-950/60 p-6 rounded-xl border border-slate-700 h-full hover:border-ai-primary/50 transition-all group-hover:-translate-y-1">
            <div className="w-12 h-12 rounded-lg bg-ai-primary/10 flex items-center justify-center mb-6 border border-ai-primary/20 text-ai-primary group-hover:scale-110 transition-transform">
              <Gavel className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{t('jury.role.2')}</h3>
            <p className="text-xs text-ai-primary font-mono mb-4">{t('jury.count.2')}</p>
            <p className="text-slate-400 text-sm leading-relaxed">{t('jury.desc.2')}</p>
          </div>
        </div>

        {/* Supervisory */}
        <div className="group relative">
           <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
           <div className="bg-slate-950/60 p-6 rounded-xl border border-slate-700 h-full hover:border-emerald-500/50 transition-all group-hover:-translate-y-1">
            <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-6 border border-emerald-500/20 text-emerald-500 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{t('jury.role.3')}</h3>
            <p className="text-xs text-emerald-500 font-mono mb-4">{t('jury.count.3')}</p>
            <p className="text-slate-400 text-sm leading-relaxed">{t('jury.desc.3')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 overflow-hidden z-10">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-ai-primary/20 backdrop-blur-sm mb-8 animate-float">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ai-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-ai-primary"></span>
            </span>
            <span className="text-ai-primary text-xs font-mono tracking-widest uppercase">{t('hero.badge')}</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-display font-bold text-white tracking-tight mb-6 leading-[0.9]">
            {t('hero.title.1')} <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-ai-primary via-white to-ai-secondary">
              {t('hero.title.2')}
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-400 font-light mb-10 max-w-3xl mx-auto">
            {t('hero.subtitle')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center mb-16 px-4">
            <button 
              onClick={() => navigate('/register')}
              className="group relative px-8 py-4 bg-ai-primary text-slate-950 font-bold text-lg rounded-full overflow-hidden transition-all hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] font-display"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative flex items-center">
                {t('nav.register')} <ArrowRight className="ml-2 w-5 h-5" />
              </span>
            </button>
            <button 
              onClick={() => document.getElementById('rules')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-transparent border border-slate-600 text-white rounded-full font-bold text-lg hover:border-ai-primary hover:text-ai-primary hover:bg-ai-primary/5 transition-all backdrop-blur-sm font-display"
            >
              {t('nav.rules')}
            </button>
          </div>

          <div className="border-t border-slate-800/50 pt-10 max-w-4xl mx-auto">
            <p className="text-slate-500 text-xs font-mono tracking-[0.2em] uppercase mb-4">{t('hero.countdown')}</p>
            <CountdownTimer />
          </div>
        </div>
      </section>

      {/* Data Dashboard */}
      <section className="py-12 relative z-20" id="news">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <StatsSection />
            <NewsSection />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 relative" id="rules">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-white flex justify-center items-center gap-3 font-display">
              <BrainCircuit className="w-8 h-8 text-ai-primary" />
              {t('rules.title')}
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto mb-8">
              {t('rules.subtitle')}
            </p>
            <button 
              onClick={() => navigate('/rules')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-800/50 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 hover:border-ai-primary/50 transition-all group font-mono text-sm"
            >
              <FileText className="w-4 h-4 text-ai-primary" />
              {t('rules.view_details')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-slate-500 group-hover:text-white" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {/* Student Group */}
            <div className="glass-card rounded-2xl p-1 relative overflow-hidden group hover:border-ai-primary/50 transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-ai-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="bg-slate-950/60 rounded-xl p-8 h-full relative z-10">
                <div className="w-14 h-14 bg-ai-primary/20 rounded-lg flex items-center justify-center mb-6 border border-ai-primary/30 text-ai-primary">
                  <GraduationCap className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2 font-display">{t('group.student')}</h3>
                <p className="text-ai-primary text-sm font-mono mb-6">目标：仅限在校生参与</p>
                
                <div className="space-y-4">
                  <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800/50">
                    <h4 className="font-bold text-slate-200 mb-1 flex items-center">
                      <Presentation className="w-4 h-4 mr-2 text-ai-primary" /> PPT 生成
                    </h4>
                    <p className="text-sm text-slate-500">赛事流程包含的第一个是 PPT 生成</p>
                  </div>
                   <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800/50">
                    <h4 className="font-bold text-slate-200 mb-1 flex items-center">
                      <FileText className="w-4 h-4 mr-2 text-ai-primary" /> 谜题解锁
                    </h4>
                    <p className="text-sm text-slate-500">基于论点进行智能检索，锁定方向</p>
                  </div>
                   <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800/50">
                    <h4 className="font-bold text-slate-200 mb-1 flex items-center">
                      <Atom className="w-4 h-4 mr-2 text-ai-primary" /> 成果孵化
                    </h4>
                    <p className="text-sm text-slate-500">整合生成完整科研申报方案</p>
                  </div>
                </div>

                <button 
                  onClick={() => navigate('/register?group=STUDENT')}
                  className="w-full mt-8 py-3 bg-ai-primary/10 hover:bg-ai-primary text-ai-primary hover:text-slate-950 font-bold rounded-lg border border-ai-primary/50 transition-all uppercase tracking-wider text-sm font-mono"
                >
                  加入学生组赛道
                </button>
              </div>
            </div>

            {/* Doctor Group */}
            <div className="glass-card rounded-2xl p-1 relative overflow-hidden group hover:border-ai-secondary/50 transition-colors">
              <div className="absolute inset-0 bg-gradient-to-br from-ai-secondary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="bg-slate-950/60 rounded-xl p-8 h-full relative z-10">
                <div className="w-14 h-14 bg-ai-secondary/20 rounded-lg flex items-center justify-center mb-6 border border-ai-secondary/30 text-ai-secondary">
                  <Stethoscope className="w-8 h-8" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-2 font-display">{t('group.doctor')}</h3>
                <p className="text-ai-secondary text-sm font-mono mb-6">目标：40岁以下青年医生，选出全国前八名</p>
                
                <div className="space-y-4">
                   <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800/50">
                    <h4 className="font-bold text-slate-200 mb-1 flex items-center">
                      <Lightbulb className="w-4 h-4 mr-2 text-ai-secondary" /> 选题与设计
                    </h4>
                    <p className="text-sm text-slate-500">AI辅助选题分析与可行性评估</p>
                  </div>
                   <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800/50">
                    <h4 className="font-bold text-slate-200 mb-1 flex items-center">
                      <FileText className="w-4 h-4 mr-2 text-ai-secondary" /> 方案撰写
                    </h4>
                    <p className="text-sm text-slate-500">生成标准严谨的研究方案报告</p>
                  </div>
                   <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800/50">
                    <h4 className="font-bold text-slate-200 mb-1 flex items-center">
                      <Users className="w-4 h-4 mr-2 text-ai-secondary" /> 线下答辩
                    </h4>
                    <p className="text-sm text-slate-500">区域精英线下对决</p>
                  </div>
                </div>

                <button 
                  onClick={() => navigate('/register?group=DOCTOR')}
                  className="w-full mt-8 py-3 bg-ai-secondary/10 hover:bg-ai-secondary text-ai-secondary hover:text-white font-bold rounded-lg border border-ai-secondary/50 transition-all uppercase tracking-wider text-sm font-mono"
                >
                  加入医生组赛道
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Jury Architecture */}
      <section className="py-12 relative" id="jury">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <JurySection />
         </div>
      </section>

      {/* Timeline */}
      <section className="py-20 relative" id="timeline">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white font-display">{t('timeline.title')}</h2>
          </div>
          <div className="relative">
            {/* Center Line for Desktop */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-transparent via-slate-700 to-transparent hidden md:block"></div>
            
            <TimelineItem date="2026.03 - 04" title="报名阶段" desc="专属报名网站开启，全渠道招募启动" align="right" active={true} />
            <TimelineItem date="2026.03 - 05" title="预热阶段" desc="AI工具培训、线上沙龙与校园宣讲" align="left" />
            <TimelineItem date="2026.05.16 - 24" title="线上极限赛" desc="12小时限时挑战，四大赛区同步竞技" align="right" />
            <TimelineItem date="2026.06" title="总决赛答辩" desc="线下成果展示，专家评审团现场打分" align="left" />
          </div>
        </div>
      </section>

      {/* Prizes Section - Redesigned */}
      <section className="py-24 relative overflow-hidden" id="prizes">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4 font-display flex justify-center items-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-400" /> {t('prizes.title')}
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-ai-primary to-ai-secondary mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
             {/* Student Prizes */}
             <div className="glass-card p-8 rounded-2xl relative overflow-hidden group hover:border-ai-primary/50 transition-all">
                <div className="absolute top-0 inset-x-0 h-1 bg-ai-primary"></div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-ai-primary/20 rounded-lg flex items-center justify-center text-ai-primary">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-display">{t('prizes.student.title')}</h3>
                </div>
                
                <div className="space-y-6">
                  {/* Item */}
                  <div className="flex gap-4 items-start">
                    <div className="mt-1 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700 text-yellow-400">
                      <Watch className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">{t('prizes.student.top5')}</h4>
                      <p className="text-slate-400 text-xs mt-1">{t('prizes.student.top5.desc')}</p>
                    </div>
                  </div>
                   {/* Item */}
                  <div className="flex gap-4 items-start">
                    <div className="mt-1 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700 text-ai-primary">
                      <Ticket className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">{t('prizes.student.top50')}</h4>
                      <p className="text-slate-400 text-xs mt-1">{t('prizes.student.top50.desc')}</p>
                    </div>
                  </div>
                   {/* Item */}
                  <div className="flex gap-4 items-start">
                    <div className="mt-1 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700 text-slate-400">
                      <Gift className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">{t('prizes.student.part')}</h4>
                      <p className="text-slate-400 text-xs mt-1">{t('prizes.student.part.desc')}</p>
                    </div>
                  </div>
                  
                  <div className="border-t border-slate-800 pt-6 mt-2 grid grid-cols-2 gap-4">
                     <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700">
                       <h5 className="text-ai-primary text-xs font-bold mb-1 flex items-center gap-1"><Share2 className="w-3 h-3"/> {t('prizes.student.share')}</h5>
                       <p className="text-[10px] text-slate-400 leading-tight">{t('prizes.student.share.desc')}</p>
                     </div>
                     <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700">
                       <h5 className="text-ai-accent text-xs font-bold mb-1 flex items-center gap-1"><Camera className="w-3 h-3"/> {t('prizes.student.pop')}</h5>
                       <p className="text-[10px] text-slate-400 leading-tight">{t('prizes.student.pop.desc')}</p>
                     </div>
                  </div>
                </div>
             </div>

             {/* Doctor Prizes */}
             <div className="glass-card p-8 rounded-2xl relative overflow-hidden group hover:border-ai-secondary/50 transition-all">
                <div className="absolute top-0 inset-x-0 h-1 bg-ai-secondary"></div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-ai-secondary/20 rounded-lg flex items-center justify-center text-ai-secondary">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-white font-display">{t('prizes.doctor.title')}</h3>
                </div>
                
                <div className="space-y-6">
                   {/* Item */}
                  <div className="flex gap-4 items-start">
                    <div className="mt-1 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700 text-yellow-400">
                      <Trophy className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">{t('prizes.doctor.top')}</h4>
                      <p className="text-slate-400 text-xs mt-1">{t('prizes.doctor.top.desc')}</p>
                    </div>
                  </div>
                   {/* Item */}
                  <div className="flex gap-4 items-start">
                    <div className="mt-1 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700 text-ai-secondary">
                      <Watch className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">{t('prizes.doctor.third')}</h4>
                      <p className="text-slate-400 text-xs mt-1">{t('prizes.doctor.third.desc')}</p>
                    </div>
                  </div>
                   {/* Item */}
                  <div className="flex gap-4 items-start">
                    <div className="mt-1 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700 text-slate-400">
                      <Gift className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">{t('prizes.doctor.part')}</h4>
                      <p className="text-slate-400 text-xs mt-1">{t('prizes.doctor.part.desc')}</p>
                    </div>
                  </div>
                </div>
             </div>
          </div>

          {/* All Participants Bonus */}
          <div className="glass-card p-6 rounded-xl border border-emerald-500/30 bg-emerald-900/10 flex flex-col md:flex-row items-center justify-between gap-4">
             <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/30">
                 <Gift className="w-5 h-5" />
               </div>
               <div>
                 <h4 className="text-white font-bold">{t('prizes.all.title')}</h4>
                 <p className="text-emerald-400/80 text-sm mt-0.5">{t('prizes.all.desc')}</p>
               </div>
             </div>
             <button onClick={() => navigate('/register')} className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-sm transition-colors whitespace-nowrap shadow-[0_0_15px_rgba(16,185,129,0.3)]">
               {t('nav.register')}
             </button>
          </div>
        </div>
      </section>
      
      {/* FAQ */}
      <section className="py-20" id="faq">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white font-display">{t('faq.title')}</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "如果我不了解菁易科研AI工具，可以参赛吗？", a: "完全可以！我们会在赛前准备阶段发布详细的使用指南，比赛本身也是学习使用AI工具的好机会。" },
              { q: "学生组必须组队吗？", a: "不强制。您可以单人参赛，也可以2-3人组队参赛。组队可能有助于分工完成多环节任务。" },
              { q: "报名截止日期是什么时候？", a: "报名期截止到2026年4月底，请务必在截止日期前提交完整信息。" },
              { q: "线上比赛需要全天在线吗？", a: "比赛时长为12小时，建议预留充足时间完成任务，但具体在线要求请关注后续赛制细则。" }
            ].map((item, idx) => (
              <div key={idx} className="glass-card border border-slate-800 rounded-lg p-6 hover:bg-slate-800/50 transition-colors">
                <h4 className="font-bold text-slate-200 flex items-start text-sm md:text-base">
                  <HelpCircle className="w-5 h-5 text-ai-primary mr-3 flex-shrink-0 mt-0.5" />
                  {item.q}
                </h4>
                <p className="text-slate-400 mt-3 ml-8 text-sm leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800 p-4 md:hidden z-50 flex justify-between items-center">
        <div>
          <p className="text-xs text-slate-400 font-mono">{t('hero.countdown')}</p>
          <p className="text-sm font-bold text-ai-primary font-mono">35 {t('time.days')}</p>
        </div>
        <button 
          onClick={() => navigate('/register')}
          className="bg-ai-primary text-slate-950 px-6 py-2 rounded-full font-bold shadow-[0_0_15px_rgba(6,182,212,0.4)] text-sm font-mono"
        >
          {t('nav.register')}
        </button>
      </div>
    </div>
  );
};

export default HomePage;