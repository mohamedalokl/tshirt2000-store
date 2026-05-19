import { useTranslation } from 'react-i18next';
import { FiAward, FiHeart, FiStar, FiUsers } from 'react-icons/fi';

const AboutUs = () => {
  const { t } = useTranslation();

  const stats = [
    { icon: FiUsers, num: '10K+', label: t('about.customers') },
    { icon: FiAward, num: '500+', label: t('about.products') },
    { icon: FiStar, num: '4.9', label: t('about.rating') },
    { icon: FiHeart, num: '100%', label: t('about.authentic') },
  ];



  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-slate-200 selection:bg-red-600 selection:text-white antialiased overflow-hidden">
      
      <div className="absolute top-0 right-1/4 w-0.5 h-full bg-gradient-to-b from-red-600/20 via-red-600/5 to-transparent pointer-events-none"></div>
      <div className="absolute top-0 right-[26%] w-0.5 h-full bg-gradient-to-b from-red-600/20 via-red-600/5 to-transparent pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-10 w-80 h-80 bg-slate-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col items-start space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-semibold tracking-wider uppercase bg-slate-800 border border-slate-700/50 text-slate-300 backdrop-blur-sm shadow-sm">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
              {t('about.badge')}
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              {t('about.title')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-slate-300 drop-shadow-sm">{t('about.brand')}</span>
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl font-normal leading-relaxed pt-2">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Story & Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Story Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="flex gap-1">
                <span className="w-6 h-1 bg-red-600 rounded-full"></span>
                <span className="w-2 h-1 bg-slate-400 rounded-full"></span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                {t('about.ourStory').split(' ')[0]} <span className="text-red-500">{t('about.ourStory').split(' ').slice(1).join(' ')}</span>
              </h2>
            </div>
            
            <div className="space-y-4 text-slate-400 leading-relaxed text-base">
              <p className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/60 hover:bg-slate-900/50 hover:border-slate-700 transition-all duration-300">{t('about.story1')}</p>
              <p className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/60 hover:bg-slate-900/50 hover:border-slate-700 transition-all duration-300">{t('about.story2')}</p>
              <p className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/60 hover:bg-slate-900/50 hover:border-slate-700 transition-all duration-300">{t('about.story3')}</p>
            </div>
          </div>
          
          {/* Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div 
                key={i} 
                className="relative overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-b from-slate-900/60 to-slate-900/20 p-6 text-center backdrop-blur-md transition-all duration-300 group hover:-translate-y-1 hover:border-slate-600 hover:shadow-lg"
              >
                <div className="absolute top-2 right-2 w-1 h-1 rounded-full bg-transparent group-hover:bg-red-500 transition-all"></div>
                <s.icon className="w-7 h-7 text-red-500 mx-auto mb-3 group-hover:scale-110 group-hover:text-red-400 transition-all duration-300" />
                <p className="text-3xl font-bold text-white tracking-tight tabular-nums">{s.num}</p>
                <p className="text-xs font-medium text-slate-500 mt-1.5 tracking-wide group-hover:text-slate-400 transition-colors">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Banner Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-24">
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 p-8 md:p-12 text-center backdrop-blur-md">
          <div className="absolute inset-0 bg-gradient-to-r from-red-600/5 via-transparent to-red-600/5 pointer-events-none"></div>
          
          <h2 className="text-2xl md:text-4xl font-bold text-white tracking-tight mb-3">
            {t('about.royalTitle')}
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-8 text-sm md:text-base font-normal leading-relaxed">
            {t('about.royalDesc')}
          </p>
          

        </div>
      </section>
    </div>
  );
};

export default AboutUs;