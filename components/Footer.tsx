import React, { useState } from 'react';
import { Mail, Phone, MapPin, Globe, Hexagon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-slate-950/80 border-t border-slate-800 py-12 relative overflow-hidden backdrop-blur-sm" id="about">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-ai-primary/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Hexagon className="h-6 w-6 text-ai-primary" />
              <h3 className="text-white text-lg font-bold font-display">{t('hero.title.1')}{t('hero.title.2')}</h3>
            </div>
            <p className="text-slate-400 mb-6 max-w-md text-sm leading-relaxed">
              {t('footer.desc')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:text-ai-primary hover:bg-slate-800 transition-all border border-slate-800">
                <Globe className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white text-lg font-bold mb-4 font-display">{t('footer.links')}</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/#rules" className="text-slate-400 hover:text-ai-primary transition-colors flex items-center"><span className="w-1 h-1 bg-ai-primary rounded-full mr-2"></span>{t('nav.rules')}</a></li>
              <li><a href="/#prizes" className="text-slate-400 hover:text-ai-primary transition-colors flex items-center"><span className="w-1 h-1 bg-ai-primary rounded-full mr-2"></span>{t('nav.awards')}</a></li>
              <li><a href="/register" className="text-slate-400 hover:text-ai-primary transition-colors flex items-center"><span className="w-1 h-1 bg-ai-primary rounded-full mr-2"></span>{t('nav.register')}</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white text-lg font-bold mb-4 font-display">{t('footer.contact')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center text-slate-400">
                <Mail className="h-4 w-4 mr-3 text-ai-primary" />
                <span>contact@research-discovery.cn</span>
              </li>
              <li className="flex items-center text-slate-400">
                <Phone className="h-4 w-4 mr-3 text-ai-primary" />
                <span>010-12345678</span>
              </li>
              <li className="flex items-start text-slate-400">
                <MapPin className="h-4 w-4 mr-3 text-ai-primary mt-1" />
                <span>北京市创新大厦 A 座</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 mt-12 pt-8 text-center text-xs text-slate-600 font-mono">
          <p>© 2026 {t('hero.title.1')}{t('hero.title.2')} AI 大赛。保留所有权利。</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;