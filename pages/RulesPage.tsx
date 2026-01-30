
import React, { useState } from 'react';
import { 
  Users, Stethoscope, GraduationCap, 
  Gamepad2, Search, FileText, Presentation, 
  Target, Zap, Egg, BookOpen, ArrowRight, ShieldAlert,
  Dna, Microscope, BrainCircuit, Scale, CheckSquare, Clock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const RulesPage: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'student' | 'doctor'>('student');

  // Fix: changed title and weight to any and made children optional to resolve JSX type mismatch with translation function
  const CriteriaCard = ({ title, weight, children }: { title: any, weight: any, children?: React.ReactNode }) => (
    <div className="bg-slate-900/40 rounded-xl border border-slate-700/50 p-6 flex flex-col h-full hover:bg-slate-900/60 transition-colors">
      <div className="flex justify-between items-start mb-4 border-b border-slate-700/50 pb-3">
        <h4 className="font-bold text-white font-display text-lg">{title}</h4>
        <span className="text-xs font-bold font-mono px-2 py-1 rounded bg-ai-primary/20 text-ai-primary border border-ai-primary/30">
          {weight}
        </span>
      </div>
      <div className="space-y-3 flex-grow text-sm">
        {children}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ai-primary/10 border border-ai-primary/30 text-ai-primary text-xs font-mono mb-4">
             <BrainCircuit className="w-4 h-4" /> 协议版本 0x24
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white font-display mb-4">{t('rules.page.title')}</h1>
          <p className="text-slate-400 font-mono text-sm tracking-wide">{t('rules.page.subtitle')}</p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-900/50 p-1.5 rounded-full border border-slate-700 flex gap-2">
            <button
              onClick={() => setActiveTab('student')}
              className={`px-6 py-3 rounded-full text-sm font-bold font-mono transition-all flex items-center gap-2 ${
                activeTab === 'student' 
                  ? 'bg-ai-primary text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              {t('rules.tab.student')}
            </button>
            <button
              onClick={() => setActiveTab('doctor')}
              className={`px-6 py-3 rounded-full text-sm font-bold font-mono transition-all flex items-center gap-2 ${
                activeTab === 'doctor' 
                  ? 'bg-ai-secondary text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Stethoscope className="w-4 h-4" />
              {t('rules.tab.doctor')}
            </button>
          </div>
        </div>

        {/* Content Container */}
        <div className="glass-card rounded-2xl border border-slate-800 p-6 md:p-10 relative overflow-hidden min-h-[600px]">
          
          {/* Ambient Background Effect */}
          <div className={`absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-10 pointer-events-none transition-colors duration-500 ${activeTab === 'student' ? 'bg-ai-primary' : 'bg-ai-secondary'}`}></div>

          {/* Student Track Content */}
          {activeTab === 'student' && (
            <div className="space-y-16 animate-fade-in relative z-10">
              
              {/* SECTION 1: OVERVIEW */}
              <div className="space-y-12">
                {/* Requirements & Mechanics Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-700">
                    <h3 className="text-ai-primary font-bold font-display text-lg mb-4 flex items-center gap-2">
                      <Users className="w-5 h-5" /> {t('rules.student.req.title')}
                    </h3>
                    <p className="text-slate-300 leading-relaxed text-sm">
                      {t('rules.student.req.desc')}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400 font-mono">最多 3 人</span>
                      <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400 font-mono">研究生/本科生</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-700 relative overflow-hidden group">
                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Egg className="w-24 h-24 text-yellow-400" />
                    </div>
                    <h3 className="text-yellow-400 font-bold font-display text-lg mb-4 flex items-center gap-2">
                      <Target className="w-5 h-5" /> {t('rules.student.mech.title')}
                    </h3>
                    <p className="text-slate-300 leading-relaxed text-sm">
                      {t('rules.student.mech.desc')}
                    </p>
                    <div className="mt-4 w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-400/50 w-2/3 animate-pulse"></div>
                    </div>
                  </div>
                </div>

                {/* Levels Timeline */}
                <div>
                  <h3 className="text-white font-bold font-display text-xl mb-8 flex items-center gap-2">
                    <Gamepad2 className="w-6 h-6 text-ai-primary" /> 关卡设置
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Level 1 */}
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-b from-ai-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none"></div>
                      <div className="bg-slate-950/80 p-6 rounded-xl border border-slate-700 h-full hover:border-ai-primary/50 transition-colors">
                        <div className="w-10 h-10 bg-ai-primary/20 rounded-lg flex items-center justify-center mb-4 text-ai-primary border border-ai-primary/30">
                          <FileText className="w-5 h-5" />
                        </div>
                        <h4 className="text-white font-bold text-lg mb-1">{t('rules.level.1.title')}</h4>
                        <p className="text-ai-primary text-xs font-mono mb-4">{t('rules.level.1.sub')}</p>
                        <p className="text-slate-400 text-sm leading-relaxed">{t('rules.level.1.desc')}</p>
                      </div>
                    </div>

                    {/* Level 2 */}
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-b from-ai-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none"></div>
                       <div className="bg-slate-950/80 p-6 rounded-xl border border-slate-700 h-full hover:border-ai-primary/50 transition-colors">
                        <div className="w-10 h-10 bg-ai-primary/20 rounded-lg flex items-center justify-center mb-4 text-ai-primary border border-ai-primary/30">
                          <Search className="w-5 h-5" />
                        </div>
                        <h4 className="text-white font-bold text-lg mb-1">{t('rules.level.2.title')}</h4>
                        <p className="text-ai-primary text-xs font-mono mb-4">{t('rules.level.2.sub')}</p>
                        <p className="text-slate-400 text-sm leading-relaxed">{t('rules.level.2.desc')}</p>
                      </div>
                    </div>

                    {/* Level 3 */}
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-b from-ai-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl pointer-events-none"></div>
                       <div className="bg-slate-950/80 p-6 rounded-xl border border-slate-700 h-full hover:border-ai-primary/50 transition-colors">
                        <div className="w-10 h-10 bg-ai-primary/20 rounded-lg flex items-center justify-center mb-4 text-ai-primary border border-ai-primary/30">
                          <Dna className="w-5 h-5" />
                        </div>
                        <h4 className="text-white font-bold text-lg mb-1">{t('rules.level.3.title')}</h4>
                        <p className="text-ai-primary text-xs font-mono mb-4">{t('rules.level.3.sub')}</p>
                        <p className="text-slate-400 text-sm leading-relaxed">{t('rules.level.3.desc')}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Case Study */}
                <div className="bg-slate-900/40 border border-dashed border-slate-700 p-6 rounded-xl">
                   <h4 className="text-slate-300 font-bold font-mono text-sm mb-4 flex items-center">
                     <ShieldAlert className="w-4 h-4 mr-2 text-yellow-500" /> {t('rules.case.title')}
                   </h4>
                   <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 mb-4">
                     <div className="text-xs text-ai-primary font-mono mb-1">参考资料</div>
                     <p className="text-white text-sm font-medium">{t('rules.case.desc')}</p>
                     <p className="text-slate-500 text-xs mt-1">作者：Herpani Sudirman, Adang Bachtiar</p>
                   </div>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="flex items-start gap-3">
                       <div className="w-1.5 h-1.5 bg-ai-primary rounded-full mt-1.5"></div>
                       <p className="text-slate-400 text-sm">{t('rules.case.ex1')}</p>
                     </div>
                     <div className="flex items-start gap-3">
                       <div className="w-1.5 h-1.5 bg-ai-primary rounded-full mt-1.5"></div>
                       <p className="text-slate-400 text-sm">{t('rules.case.ex2')}</p>
                     </div>
                   </div>
                </div>
              </div>

              {/* SECTION 2: JUDGING CRITERIA (STUDENT) */}
              <div className="border-t border-slate-800 pt-12">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white font-display flex items-center justify-center gap-2">
                    <Scale className="w-6 h-6 text-ai-primary" /> {t('criteria.title')}
                  </h3>
                  <p className="text-slate-500 text-sm mt-1">{t('criteria.subtitle')}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Module 1 */}
                  <CriteriaCard title={t('criteria.student.m1.title')} weight={t('criteria.student.m1.w')}>
                    <div className="mb-2">
                       <p className="font-bold text-slate-200">{t('criteria.student.m1.d1')}</p>
                       <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1 overflow-hidden">
                         <div className="bg-ai-primary h-full w-[60%]"></div>
                       </div>
                    </div>
                    <div className="mb-4">
                       <p className="font-bold text-slate-200">{t('criteria.student.m1.d2')}</p>
                       <p className="text-slate-500 text-xs mt-1">{t('criteria.student.m1.d2.sub')}</p>
                       <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1 overflow-hidden">
                         <div className="bg-ai-primary/70 h-full w-[40%]"></div>
                       </div>
                    </div>
                    <div className="border-t border-slate-800 pt-3">
                       <div className="flex justify-between text-xs text-slate-400 py-1"><span>0-20</span><span>{t('criteria.score.0_20')}</span></div>
                       <div className="flex justify-between text-xs text-slate-400 py-1"><span>21-40</span><span>{t('criteria.score.21_40')}</span></div>
                       <div className="flex justify-between text-xs text-slate-400 py-1"><span>81-100</span><span>{t('criteria.score.81_100')}</span></div>
                    </div>
                  </CriteriaCard>

                  {/* Module 2 */}
                  <CriteriaCard title={t('criteria.student.m2.title')} weight={t('criteria.student.m2.w')}>
                    <ul className="space-y-3">
                       <li className="flex justify-between items-center">
                         <span className="text-slate-300">{t('criteria.student.m2.d1')}</span>
                         <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                       </li>
                       <li className="flex justify-between items-center">
                         <span className="text-slate-300">{t('criteria.student.m2.d2')}</span>
                         <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                       </li>
                       <li className="flex justify-between items-center">
                         <span className="text-slate-300">{t('criteria.student.m2.d3')}</span>
                         <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                       </li>
                       <li className="flex justify-between items-center">
                         <span className="text-slate-300">{t('criteria.student.m2.d4')}</span>
                         <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                       </li>
                    </ul>
                    <div className="mt-4 p-3 bg-slate-900 rounded text-xs text-slate-500">
                      根据新颖性、深度、适应性和颠覆潜力进行评估。
                    </div>
                  </CriteriaCard>

                  {/* Module 3 */}
                  <CriteriaCard title={t('criteria.time.title')} weight={t('criteria.time.w')}>
                     <p className="text-slate-400 mb-4">{t('criteria.time.desc')}</p>
                     <div className="space-y-2">
                       <div className="flex items-center justify-between text-xs bg-slate-900/50 p-2 rounded">
                          <span className="text-yellow-400 font-bold">前 5%</span>
                          <span className="text-white">100 分</span>
                       </div>
                       <div className="flex items-center justify-between text-xs bg-slate-900/50 p-2 rounded">
                          <span className="text-slate-300">6% - 10%</span>
                          <span className="text-white">80 分</span>
                       </div>
                        <div className="flex items-center justify-between text-xs bg-slate-900/50 p-2 rounded">
                          <span className="text-slate-400">11% - 20%</span>
                          <span className="text-white">60 分</span>
                       </div>
                     </div>
                  </CriteriaCard>
                </div>
              </div>


              <div className="flex justify-center pt-8">
                 <button 
                  onClick={() => navigate('/register?group=STUDENT')}
                  className="px-8 py-4 bg-ai-primary text-slate-950 font-bold rounded-full hover:bg-cyan-400 transition-all shadow-[0_0_25px_rgba(6,182,212,0.4)] font-display flex items-center gap-2"
                >
                  开启挑战 <ArrowRight className="w-5 h-5" />
                </button>
              </div>

            </div>
          )}

          {/* Doctor Track Content */}
          {activeTab === 'doctor' && (
            <div className="space-y-16 animate-fade-in relative z-10">
              
              {/* SECTION 1: OVERVIEW */}
              <div className="space-y-12">
                <div className="bg-slate-900/60 p-6 rounded-xl border border-slate-700">
                  <h3 className="text-ai-secondary font-bold font-display text-lg mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5" /> {t('rules.student.req.title')}
                  </h3>
                  <p className="text-slate-300 leading-relaxed text-sm">
                    {t('rules.doctor.req')}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Online Phase */}
                  <div className="glass-card bg-slate-950/80 p-8 rounded-2xl border-t-4 border-t-ai-secondary relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-6 opacity-5">
                      <Zap className="w-32 h-32 text-white" />
                    </div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-full bg-ai-secondary/20 flex items-center justify-center text-ai-secondary border border-ai-secondary/30">
                        <BookOpen className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{t('rules.doctor.online.title')}</h3>
                        <span className="text-xs text-ai-secondary font-mono">阶段 01</span>
                      </div>
                    </div>
                    <ul className="space-y-4 text-slate-300 text-sm">
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-mono shrink-0">1</span>
                        {t('rules.doctor.online.desc')}
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-mono shrink-0">2</span>
                        AI 辅助可行性分析
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-mono shrink-0">3</span>
                        研究方法与预期成果
                      </li>
                    </ul>
                  </div>

                  {/* Offline Phase */}
                  <div className="glass-card bg-slate-950/80 p-8 rounded-2xl border-t-4 border-t-yellow-500 relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-6 opacity-5">
                      <Presentation className="w-32 h-32 text-white" />
                    </div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500 border border-yellow-500/30">
                        <Microscope className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{t('rules.doctor.offline.title')}</h3>
                        <span className="text-xs text-yellow-500 font-mono">阶段 02</span>
                      </div>
                    </div>
                    <ul className="space-y-4 text-slate-300 text-sm">
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-mono shrink-0">1</span>
                        {t('rules.doctor.offline.desc')}
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-mono shrink-0">2</span>
                        现场 PPT 汇报
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-mono shrink-0">3</span>
                        专家组现场答辩
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

               {/* SECTION 2: JUDGING CRITERIA (DOCTOR) */}
              <div className="border-t border-slate-800 pt-12">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white font-display flex items-center justify-center gap-2">
                    <Scale className="w-6 h-6 text-ai-secondary" /> {t('criteria.title')}
                  </h3>
                  <p className="text-slate-500 text-sm mt-1">{t('criteria.subtitle')}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Module 1 */}
                  <CriteriaCard title={t('criteria.doctor.m1.title')} weight={t('criteria.doctor.m1.w')}>
                     <p className="text-slate-300 mb-4">{t('criteria.doctor.m1.desc')}</p>
                     <div className="border-t border-slate-800 pt-3 space-y-2">
                       <div className="flex justify-between text-xs text-slate-400"><span>0-20</span><span>无相关性</span></div>
                       <div className="flex justify-between text-xs text-slate-400"><span>41-60</span><span>中等相关性</span></div>
                       <div className="flex justify-between text-xs text-slate-400"><span>81-100</span><span>高度相关性</span></div>
                    </div>
                  </CriteriaCard>

                  {/* Module 2 */}
                  <CriteriaCard title={t('criteria.doctor.m2.title')} weight={t('criteria.doctor.m2.w')}>
                     <div className="mb-4">
                       <p className="font-bold text-slate-200">{t('criteria.doctor.m2.d1')}</p>
                       <p className="text-xs text-slate-500 mt-1 leading-tight">{t('criteria.doctor.m2.d1.desc')}</p>
                     </div>
                     <div className="mb-4">
                       <p className="font-bold text-slate-200">{t('criteria.doctor.m2.d2')}</p>
                       <p className="text-xs text-slate-500 mt-1 leading-tight">{t('criteria.doctor.m2.d2.desc')}</p>
                     </div>
                     <div className="grid grid-cols-1 gap-1 text-[10px] text-slate-400 bg-slate-950 p-2 rounded">
                       <div>{t('criteria.doctor.level1')}</div>
                       <div>{t('criteria.doctor.level3')}</div>
                       <div>{t('criteria.doctor.level5')}</div>
                     </div>
                  </CriteriaCard>

                  {/* Module 3 */}
                  <CriteriaCard title={t('criteria.time.title')} weight={t('criteria.time.w')}>
                     <p className="text-slate-400 mb-4">{t('criteria.time.desc')}</p>
                     <div className="space-y-2">
                       <div className="flex items-center justify-between text-xs bg-slate-900/50 p-2 rounded">
                          <span className="text-yellow-400 font-bold">前 5%</span>
                          <span className="text-white">100 分</span>
                       </div>
                       <div className="flex items-center justify-between text-xs bg-slate-900/50 p-2 rounded">
                          <span className="text-slate-300">6% - 10%</span>
                          <span className="text-white">80 分</span>
                       </div>
                        <div className="flex items-center justify-between text-xs bg-slate-900/50 p-2 rounded">
                          <span className="text-slate-400">11% - 20%</span>
                          <span className="text-white">60 分</span>
                       </div>
                     </div>
                  </CriteriaCard>
                </div>
              </div>


               <div className="flex justify-center pt-8">
                 <button 
                  onClick={() => navigate('/register?group=DOCTOR')}
                  className="px-8 py-4 bg-ai-secondary text-white font-bold rounded-full hover:bg-purple-500 transition-all shadow-[0_0_25px_rgba(139,92,246,0.4)] font-display flex items-center gap-2"
                >
                  提交申报方案 <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default RulesPage;
