import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Globe, LayoutDashboard } from 'lucide-react';
import { NavItem } from '../types';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems: NavItem[] = [
    { label: t('nav.home'), path: '/' },
    { label: t('nav.rules'), path: '/rules' },
    { label: t('nav.awards'), path: '/#prizes' },
    { label: t('nav.news'), path: '/#news' },
    { label: t('nav.status'), path: '/status' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    setIsOpen(false);
    if (path.startsWith('/#')) {
      const elementId = path.substring(2);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          const el = document.getElementById(elementId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const el = document.getElementById(elementId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(path);
      window.scrollTo(0, 0);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-slate-950/90 backdrop-blur-md border-ai-primary/20 py-3' : 'bg-transparent border-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer group" onClick={() => navigate('/')}>
            <div className="flex-shrink-0 flex items-center gap-2 relative">
              <div className="relative bg-slate-900 border border-slate-700 p-1.5 rounded-lg group-hover:border-ai-primary/50 transition-colors">
                <Sparkles className="h-6 w-6 text-ai-primary" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight text-white leading-none">
                  科研
                  <span className="text-ai-primary">发现</span>
                </span>
                <span className="text-[10px] text-slate-400 font-mono tracking-widest mt-0.5">AI 助力科研</span>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.path)}
                className="text-slate-300 hover:text-white hover:bg-white/5 px-3 py-2 rounded-md text-sm font-medium transition-all font-mono"
              >
                {item.label}
              </button>
            ))}
            
            <div className="h-6 w-px bg-slate-800 mx-2"></div>

            <button 
              onClick={() => navigate('/admin')}
              className="flex items-center gap-1.5 text-slate-400 hover:text-ai-primary transition-colors text-xs font-mono px-2"
              title={t('nav.admin')}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden xl:inline">{t('nav.admin')}</span>
            </button>

            <button 
              onClick={() => navigate('/register')}
              className="bg-ai-primary text-slate-950 px-5 py-2 rounded-full text-sm font-bold shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] hover:bg-cyan-400 transition-all font-mono"
            >
              {t('nav.register')}
            </button>
          </div>

          <div className="flex items-center lg:hidden gap-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-slate-950/95 backdrop-blur-xl border-b border-slate-800 absolute w-full left-0 top-full">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.path)}
                className="block w-full text-left text-slate-300 hover:text-ai-primary hover:bg-slate-900 px-4 py-3 rounded-lg text-base font-medium font-mono"
              >
                {item.label}
              </button>
            ))}
            <button
                onClick={() => handleNavClick('/admin')}
                className="block w-full text-left text-slate-300 hover:text-ai-primary hover:bg-slate-900 px-4 py-3 rounded-lg text-base font-medium font-mono flex items-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" /> {t('nav.admin')}
            </button>
            <div className="border-t border-slate-800 pt-4 mt-2 space-y-3">
              <button 
                onClick={() => handleNavClick('/register')}
                className="block w-full text-center bg-ai-primary text-slate-950 px-4 py-3 rounded-lg text-base font-bold font-mono shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              >
                {t('nav.register')}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;