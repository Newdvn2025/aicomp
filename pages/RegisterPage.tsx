import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { UserGroup, FormData, TeamMember } from '../types';
import { CheckCircle, ChevronRight, ChevronLeft, Upload, Plus, Trash2, Cpu, UserCircle, Users, FileText, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const initialTeamMember: TeamMember = {
  name: '',
  gender: '',
  age: '',
  phone: '',
  email: '',
  idCard: '',
  school: '',
  degree: '',
  major: '',
  grade: ''
};

const initialFormData: FormData = {
  group: null,
  name: '',
  gender: '',
  age: '',
  phone: '',
  email: '',
  idCard: '',
  knowsAI: 'no',
  source: '',
  schoolName: '',
  degree: '',
  major: '',
  grade: '',
  isTeam: false,
  teamName: '',
  teamMembers: [],
  hospitalName: '',
  department: '',
  title: '',
  yearsOfWork: '',
  certificateFile: null,
};

const RegisterPage: React.FC = () => {
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const groupParam = searchParams.get('group');
    if (groupParam === 'STUDENT') {
      setFormData(prev => ({ ...prev, group: UserGroup.STUDENT }));
    } else if (groupParam === 'DOCTOR') {
      setFormData(prev => ({ ...prev, group: UserGroup.DOCTOR }));
    }
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
       const checked = (e.target as HTMLInputElement).checked;
       setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
       setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, certificateFile: e.target.files![0] }));
    }
  };

  const addTeamMember = () => {
    if ((formData.teamMembers?.length || 0) < 5) { // Limit to reasonable number
      setFormData(prev => ({ ...prev, teamMembers: [...(prev.teamMembers || []), { ...initialTeamMember }] }));
    }
  };

  const removeTeamMember = (index: number) => {
    const newMembers = [...(formData.teamMembers || [])];
    newMembers.splice(index, 1);
    setFormData(prev => ({ ...prev, teamMembers: newMembers }));
  };

  const updateTeamMember = (index: number, field: keyof TeamMember, value: string) => {
    const newMembers = [...(formData.teamMembers || [])];
    newMembers[index] = { ...newMembers[index], [field]: value };
    setFormData(prev => ({ ...prev, teamMembers: newMembers }));
  };

  const validateStep = (currentStep: number) => {
    if (currentStep === 1) {
      if (!formData.group) return false;
      // If student, implicitly handled by default values, but we ensure group is selected
    }
    if (currentStep === 2) {
      // Validate Basic Info
      if (!formData.name || !formData.phone || !formData.idCard || !formData.email) return false;
      
      if (formData.group === UserGroup.STUDENT) {
        if (!formData.schoolName || !formData.major) return false;
        if (formData.isTeam) {
            if (!formData.teamName) return false;
            // Validate Team Members? Assuming optional for now or at least one?
            // User said "Team can fill in multiple people".
            // Let's enforce that if team members exist, they must have names.
            if (formData.teamMembers && formData.teamMembers.some(m => !m.name || !m.idCard)) return false;
        }
      } else {
        if (!formData.hospitalName) return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
      window.scrollTo(0, 0);
    } else {
      alert('请填写所有必填字段');
    }
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo(0, 0);
    }, 1500);
  };

  const renderStudentForm = () => (
    <div className="space-y-8">
      {/* Team Info if Team */}
      {formData.isTeam && (
        <div className="glass-card bg-slate-900/40 p-6 rounded-xl border border-slate-700">
           <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
             <Users className="w-5 h-5 text-ai-primary" />
             团队信息
           </h3>
           <div>
              <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">团队名称 <span className="text-ai-primary">*</span></label>
              <input type="text" name="teamName" value={formData.teamName} onChange={handleChange} className="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-lg focus:border-ai-primary outline-none text-white" />
           </div>
        </div>
      )}

      {/* Leader / Individual Info */}
      <div className="glass-card bg-slate-900/40 p-6 rounded-xl border border-slate-700">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <UserCircle className="w-5 h-5 text-ai-primary" />
          {formData.isTeam ? '队长信息' : '个人信息'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.name')} <span className="text-ai-primary">*</span></label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.gender')}</label>
            <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white">
              <option value="">{t('reg.option.select')}</option>
              <option value="male">{t('reg.option.male')}</option>
              <option value="female">{t('reg.option.female')}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.id')} <span className="text-ai-primary">*</span></label>
            <input type="text" name="idCard" value={formData.idCard} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.phone')} <span className="text-ai-primary">*</span></label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.email')} <span className="text-ai-primary">*</span></label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
          </div>
           <div>
            <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.school')} <span className="text-ai-primary">*</span></label>
            <input type="text" name="schoolName" value={formData.schoolName} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
          </div>
          <div>
             <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.degree')}</label>
             <select name="degree" value={formData.degree} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white">
               <option value="">{t('reg.option.select')}</option>
               <option value="undergraduate">{t('reg.option.undergrad')}</option>
               <option value="master">{t('reg.option.master')}</option>
               <option value="phd">{t('reg.option.phd')}</option>
             </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.major')} <span className="text-ai-primary">*</span></label>
            <input type="text" name="major" value={formData.major} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
          </div>
        </div>
      </div>

      {/* Team Members */}
      {formData.isTeam && (
        <div className="space-y-4">
           <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Users className="w-5 h-5 text-slate-400" />
                团队成员
              </h3>
              <button onClick={addTeamMember} className="text-sm text-ai-primary hover:text-cyan-300 flex items-center font-medium font-mono border border-ai-primary/30 px-3 py-1.5 rounded-lg bg-ai-primary/10">
                <Plus className="w-4 h-4 mr-1" /> 添加成员
              </button>
           </div>
           
           {formData.teamMembers?.map((member, index) => (
             <div key={index} className="glass-card bg-slate-900/40 p-6 rounded-xl border border-slate-700 relative group hover:border-ai-primary/50 transition-colors">
                <button onClick={() => removeTeamMember(index)} className="absolute top-4 right-4 text-slate-500 hover:text-red-400 p-1 hover:bg-red-500/10 rounded transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
                <h4 className="text-sm font-bold text-ai-primary mb-4 font-mono uppercase flex items-center gap-2">
                  <Users className="w-4 h-4" /> 成员 #{index + 1}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1.5 font-mono ml-1">姓名</label>
                      <input placeholder={t('reg.ph.name')} value={member.name} onChange={(e) => updateTeamMember(index, 'name', e.target.value)} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white transition-all placeholder:text-slate-600" />
                  </div>
                  <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1.5 font-mono ml-1">性别</label>
                      <select value={member.gender} onChange={(e) => updateTeamMember(index, 'gender', e.target.value)} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white transition-all placeholder:text-slate-600 appearance-none">
                          <option value="">性别</option>
                          <option value="male">{t('reg.option.male')}</option>
                          <option value="female">{t('reg.option.female')}</option>
                      </select>
                  </div>
                  <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1.5 font-mono ml-1">身份证号</label>
                      <input placeholder="身份证号" value={member.idCard} onChange={(e) => updateTeamMember(index, 'idCard', e.target.value)} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white transition-all placeholder:text-slate-600" />
                  </div>
                  <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1.5 font-mono ml-1">手机号</label>
                      <input placeholder="手机号" value={member.phone} onChange={(e) => updateTeamMember(index, 'phone', e.target.value)} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white transition-all placeholder:text-slate-600" />
                  </div>
                  <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1.5 font-mono ml-1">邮箱</label>
                      <input placeholder="邮箱" value={member.email} onChange={(e) => updateTeamMember(index, 'email', e.target.value)} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white transition-all placeholder:text-slate-600" />
                  </div>
                  <div>
                      <label className="block text-xs font-medium text-slate-500 mb-1.5 font-mono ml-1">学校</label>
                      <input placeholder="学校" value={member.school} onChange={(e) => updateTeamMember(index, 'school', e.target.value)} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white transition-all placeholder:text-slate-600" />
                  </div>
                  <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-slate-500 mb-1.5 font-mono ml-1">专业</label>
                      <input placeholder="专业" value={member.major} onChange={(e) => updateTeamMember(index, 'major', e.target.value)} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white transition-all placeholder:text-slate-600" />
                  </div>
                </div>
             </div>
           ))}
           {formData.teamMembers?.length === 0 && (
             <div className="text-center py-8 border-2 border-dashed border-slate-800 rounded-xl text-slate-500">
               暂无成员，请点击右上角添加
             </div>
           )}
        </div>
      )}
    </div>
  );

  const renderDoctorForm = () => (
    <div className="glass-card bg-slate-900/40 p-6 rounded-xl border border-slate-700">
      <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
        <UserCircle className="w-5 h-5 text-ai-secondary" />
        医生基本与专业信息
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Basic Info */}
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.name')} <span className="text-ai-primary">*</span></label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.gender')}</label>
          <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white">
            <option value="">{t('reg.option.select')}</option>
            <option value="male">{t('reg.option.male')}</option>
            <option value="female">{t('reg.option.female')}</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.id')} <span className="text-ai-primary">*</span></label>
          <input type="text" name="idCard" value={formData.idCard} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.phone')} <span className="text-ai-primary">*</span></label>
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.email')} <span className="text-ai-primary">*</span></label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
        </div>

        {/* Professional Info */}
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.hospital')} <span className="text-ai-primary">*</span></label>
          <input type="text" name="hospitalName" value={formData.hospitalName} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2 font-mono">{t('reg.label.title')}</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700 rounded-lg focus:border-ai-primary outline-none text-white" />
        </div>
      </div>
    </div>
  );

  const renderConfirmation = () => (
    <div className="space-y-6">
      <div className="glass-card bg-slate-900/40 p-6 rounded-xl border border-slate-700">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-ai-primary" />
          信息确认
        </h3>
        <div className="space-y-4 text-sm">
          <div className="grid grid-cols-3 gap-4 border-b border-slate-800 pb-4">
            <span className="text-slate-500">报名组别</span>
            <span className="col-span-2 text-white font-medium">
              {formData.group === UserGroup.STUDENT ? '学生组' : '医生组'} 
              {formData.group === UserGroup.STUDENT && (formData.isTeam ? ' - 团队' : ' - 个人')}
            </span>
          </div>
          {formData.isTeam && (
            <div className="grid grid-cols-3 gap-4 border-b border-slate-800 pb-4">
              <span className="text-slate-500">团队名称</span>
              <span className="col-span-2 text-white font-medium">{formData.teamName}</span>
            </div>
          )}
          <div className="grid grid-cols-3 gap-4 border-b border-slate-800 pb-4">
            <span className="text-slate-500">姓名</span>
            <span className="col-span-2 text-white font-medium">{formData.name}</span>
          </div>
          <div className="grid grid-cols-3 gap-4 border-b border-slate-800 pb-4">
            <span className="text-slate-500">身份证号</span>
            <span className="col-span-2 text-white font-medium">{formData.idCard}</span>
          </div>
          <div className="grid grid-cols-3 gap-4 border-b border-slate-800 pb-4">
             <span className="text-slate-500">手机号</span>
             <span className="col-span-2 text-white font-medium">{formData.phone}</span>
          </div>
          {formData.group === UserGroup.STUDENT ? (
             <div className="grid grid-cols-3 gap-4 border-b border-slate-800 pb-4">
                <span className="text-slate-500">学校/专业</span>
                <span className="col-span-2 text-white font-medium">{formData.schoolName} / {formData.major}</span>
             </div>
          ) : (
             <div className="grid grid-cols-3 gap-4 border-b border-slate-800 pb-4">
                <span className="text-slate-500">医院</span>
                <span className="col-span-2 text-white font-medium">{formData.hospitalName}</span>
             </div>
          )}
        </div>
      </div>
      
      {formData.isTeam && formData.teamMembers && formData.teamMembers.length > 0 && (
        <div className="glass-card bg-slate-900/40 p-6 rounded-xl border border-slate-700">
           <h3 className="text-lg font-bold text-white mb-4">团队成员 ({formData.teamMembers.length})</h3>
           <div className="space-y-3">
             {formData.teamMembers.map((m, i) => (
               <div key={i} className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg text-sm">
                 <span className="text-white font-medium">{m.name}</span>
                 <span className="text-slate-400">{m.school} - {m.major}</span>
               </div>
             ))}
           </div>
        </div>
      )}
    </div>
  );

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4">
        <div className="glass-card max-w-lg w-full rounded-2xl p-8 text-center border border-ai-primary/30 shadow-[0_0_30px_rgba(6,182,212,0.1)]">
          <div className="w-20 h-20 bg-ai-primary/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-ai-primary/50">
            <CheckCircle className="w-10 h-10 text-ai-primary" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">报名提交成功</h2>
          <p className="text-slate-400 mb-6">
            请扫描下方二维码加入赛事官方企业微信群，获取最新赛事通知。
          </p>
          <div className="bg-white p-4 rounded-xl w-48 h-48 mx-auto mb-8 flex items-center justify-center">
             {/* Placeholder for QR Code */}
             <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400 text-xs">
               企业微信二维码
             </div>
          </div>
          <div className="space-y-3">
            <button onClick={() => navigate('/')} className="w-full bg-ai-primary text-slate-950 py-3 rounded-lg font-bold hover:bg-cyan-400 transition-colors font-mono">
              返回首页
            </button>
            <button onClick={() => navigate('/status')} className="w-full bg-slate-800 text-white py-3 rounded-lg font-bold hover:bg-slate-700 transition-colors font-mono">
              查询报名状态
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-2xl shadow-xl overflow-hidden border border-slate-800">
          {/* Header */}
          <div className="bg-slate-900/60 px-8 py-6 border-b border-slate-800">
            <h1 className="text-2xl font-bold text-white flex items-center gap-2 font-display">
              <Cpu className="w-6 h-6 text-ai-primary" />
              {t('reg.title')}
            </h1>
            <p className="text-slate-500 text-sm mt-1">安全通道 // 0x29A</p>
          </div>

          {/* Progress Steps */}
          <div className="px-8 py-8 border-b border-slate-800 bg-slate-900/30">
            <div className="flex items-center justify-between relative">
              <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-slate-800 -z-0 transform -translate-y-1/2 mx-4"></div>
              {[1, 2, 3].map((s) => (
                <div key={s} className="relative z-10 flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${
                    step >= s ? 'bg-ai-primary border-ai-primary text-slate-900 shadow-[0_0_15px_rgba(6,182,212,0.4)]' : 'bg-slate-900 border-slate-700 text-slate-500'
                  }`}>
                    {s}
                  </div>
                  <span className={`text-[10px] mt-2 font-mono uppercase tracking-wider ${step >= s ? 'text-ai-primary' : 'text-slate-600'}`}>
                    {s === 1 ? '选择组别' : s === 2 ? '填写信息' : '确认信息'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Form Content */}
          <div className="p-8">
            {/* Step 1: Select Group */}
            {step === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-white mb-6 font-display">{t('reg.section.track')}</h2>
                <div className="grid grid-cols-1 gap-6">
                  {/* Student Option */}
                  <div className={`border rounded-xl p-6 transition-all duration-300 relative group overflow-hidden ${formData.group === UserGroup.STUDENT ? 'border-ai-primary bg-ai-primary/5' : 'border-slate-700 bg-slate-900/50 hover:border-slate-500'}`}>
                    <div className="flex items-center mb-4 cursor-pointer" onClick={() => setFormData(prev => ({ ...prev, group: UserGroup.STUDENT }))}>
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${formData.group === UserGroup.STUDENT ? 'bg-ai-primary text-slate-900' : 'bg-slate-800 text-slate-400'}`}>
                        <UserCircle className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{t('group.student')}</h3>
                        <span className="text-xs text-ai-primary font-mono">{t('reg.badge.academic')}</span>
                      </div>
                      {formData.group === UserGroup.STUDENT && <div className="ml-auto"><CheckCircle className="w-6 h-6 text-ai-primary" /></div>}
                    </div>
                    
                    {/* Sub-options for Student */}
                    {formData.group === UserGroup.STUDENT && (
                       <div className="mt-6 pt-6 border-t border-slate-700/50 grid grid-cols-2 gap-4">
                          <label className={`cursor-pointer border rounded-lg p-4 flex items-center justify-center gap-2 transition-all ${!formData.isTeam ? 'bg-ai-primary/10 border-ai-primary text-white' : 'bg-slate-900 border-slate-700 text-slate-400'}`}>
                             <input type="radio" name="studentType" className="hidden" checked={!formData.isTeam} onChange={() => setFormData(prev => ({ ...prev, isTeam: false }))} />
                             <UserCircle className="w-4 h-4" /> 个人报名
                          </label>
                          <label className={`cursor-pointer border rounded-lg p-4 flex items-center justify-center gap-2 transition-all ${formData.isTeam ? 'bg-ai-primary/10 border-ai-primary text-white' : 'bg-slate-900 border-slate-700 text-slate-400'}`}>
                             <input type="radio" name="studentType" className="hidden" checked={formData.isTeam} onChange={() => setFormData(prev => ({ ...prev, isTeam: true }))} />
                             <Users className="w-4 h-4" /> 团队报名
                          </label>
                       </div>
                    )}
                  </div>

                  {/* Doctor Option */}
                  <div className={`cursor-pointer border rounded-xl p-6 transition-all duration-300 relative group overflow-hidden ${formData.group === UserGroup.DOCTOR ? 'border-ai-secondary bg-ai-secondary/5' : 'border-slate-700 bg-slate-900/50 hover:border-slate-500'}`}
                      onClick={() => setFormData(prev => ({ ...prev, group: UserGroup.DOCTOR }))}>
                    <div className="flex items-center">
                       <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${formData.group === UserGroup.DOCTOR ? 'bg-ai-secondary text-white' : 'bg-slate-800 text-slate-400'}`}>
                        <Plus className="w-7 h-7" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{t('group.doctor')}</h3>
                        <span className="text-xs text-ai-secondary font-mono">{t('reg.badge.professional')}</span>
                      </div>
                      {formData.group === UserGroup.DOCTOR && <div className="ml-auto"><CheckCircle className="w-6 h-6 text-ai-secondary" /></div>}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Form */}
            {step === 2 && (
              <div>
                {formData.group === UserGroup.STUDENT ? renderStudentForm() : renderDoctorForm()}
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && renderConfirmation()}

            {/* Navigation Buttons */}
            <div className="mt-8 flex justify-between pt-6 border-t border-slate-800">
              {step > 1 && (
                <button onClick={handleBack} className="flex items-center px-6 py-3 text-slate-400 hover:text-white transition-colors font-mono">
                  <ChevronLeft className="w-4 h-4 mr-2" /> {t('reg.btn.back')}
                </button>
              )}
              <div className="ml-auto">
                {step < 3 ? (
                  <button onClick={handleNext} className="flex items-center px-8 py-3 bg-white text-slate-900 rounded-lg font-bold hover:bg-slate-200 transition-colors font-mono">
                    {t('reg.btn.next')} <ChevronRight className="w-4 h-4 ml-2" />
                  </button>
                ) : (
                  <button onClick={handleSubmit} disabled={isSubmitting} className="flex items-center px-8 py-3 bg-ai-primary text-slate-950 rounded-lg font-bold hover:bg-cyan-400 transition-colors font-mono disabled:opacity-50 disabled:cursor-not-allowed">
                    {isSubmitting ? 'Submitting...' : '确认并提交'} <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
