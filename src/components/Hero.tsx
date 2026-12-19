import React, { useState, useEffect } from 'react';
import { useSite } from '../context/SiteContext';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowLeft, Monitor, ShoppingBag, Smartphone, Database, LineChart, BrainCircuit, Bot } from 'lucide-react';
import { triggerBookingModal } from './BookingModal';
import { ToolAnalyzerModal } from './ToolAnalyzerModal';
import { LayoutTemplate, ScanSearch } from 'lucide-react';
import { STORY_ASSETS } from './storytelling/storyAssets';


const TYPEWRITER_PHRASES_AR = [
  "نحوّل فكرتك إلى منتج رقمي قابل للنمو والتوسع.",
  "نبني مواقع ومنصات رقمية تبرز قوة علامتك وتجذب عملاءك.",
  "نطلق متجرك الإلكتروني مهيأ للمبيعات ومصمم لمضاعفة الأرباح.",
  "نطور أنظمة رقمية مخصصة تضبط العمليات وترفع الكفاءة.",
  "نصمم برمجيات مالية وإدارية دقيقة تلائم حجم عملياتك.",
  "نبني أنظمة ERP وCRM متكاملة تحكم إدارة الموارد والعملاء.",
  "نحوّل المنتجات والكتالوجات إلى تجارب رقمية تفاعلية استثنائية.",
  "نطور تطبيقات ذكية مصممة لتحقيق أهداف مشروعك.",
  "نربط منظومة أعمالك بالأتمتة المتقدمة والذكاء الاصطناعي."
];

const TYPEWRITER_PHRASES_EN = [
  "We turn your vision into a scalable, high-performing digital product.",
  "We build platforms and digital experiences that elevate your brand.",
  "We launch high-converting e-commerce engines built to scale revenue.",
  "We engineer custom digital systems that streamline operations and cut waste.",
  "We design enterprise financial and operational software tailored to your workflow.",
  "We build integrated ERP & CRM architectures for unified management control.",
  "We transform products and catalogs into extraordinary interactive digital journeys.",
  "We engineer intelligent applications aligned with your strategic goals.",
  "We connect your business ecosystem with advanced automation and practical AI."
];

const SHOWCASE_ITEMS = [
  { id: 'web', icon: Monitor, labelAr: 'موقع إلكتروني', labelEn: 'Website', color: 'var(--color-primary)', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80' },
  { id: 'store', icon: ShoppingBag, labelAr: 'متجر إلكتروني', labelEn: 'Online Store', color: 'var(--color-secondary)', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80' },
  { id: 'market', icon: ShoppingBag, labelAr: 'سوق إلكتروني', labelEn: 'Marketplace', color: 'var(--color-accent)', image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&q=80' },
  { id: 'app', icon: Smartphone, labelAr: 'تطبيق مخصص', labelEn: 'Custom App', color: 'var(--color-purple)', image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80' },
  { id: 'erp', icon: Database, labelAr: 'نظام إداري ERP', labelEn: 'ERP System', color: 'var(--color-primary)', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80' },
  { id: 'crm', icon: LineChart, labelAr: 'نظام عملاء CRM', labelEn: 'CRM System', color: 'var(--color-secondary)', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80' },
  { id: 'ai', icon: Bot, labelAr: 'ذكاء اصطناعي', labelEn: 'Artificial Intelligence', color: 'var(--color-accent)', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&q=80' },
];

const DynamicTypewriter = ({ isEn }: { isEn: boolean }) => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(60);

  const phrases = isEn ? TYPEWRITER_PHRASES_EN : TYPEWRITER_PHRASES_AR;

  useEffect(() => {
    setPhraseIndex(0);
    setDisplayedText('');
    setIsDeleting(false);
    setTypingSpeed(60);
  }, [isEn]);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex] || '';
    let timer: NodeJS.Timeout;

    if (!isDeleting && displayedText === currentPhrase) {
      // Pause at the end of typing
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === '') {
      // Move to next phrase
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
      setTypingSpeed(60);
    } else {
      // Typing or deleting
      timer = setTimeout(() => {
        setDisplayedText((prev) => 
          isDeleting ? prev.slice(0, -1) : currentPhrase.slice(0, prev.length + 1)
        );
        setTypingSpeed(isDeleting ? 30 : 60);
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, phraseIndex, typingSpeed, phrases]);

  return (
    <span className="inline text-white font-extrabold tracking-normal">
      {displayedText}
      <span className="inline-block w-[2px] bg-[var(--color-primary)] h-[1.05em] align-middle animate-pulse mx-1.5 shrink-0 rounded-full" />
    </span>
  );
};

const InteractiveShowcase = () => {
  const { config } = useSite();
  const isEn = config.language === 'en';
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (hovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [hovered]);

  return (
    <div className="relative w-full aspect-square max-w-[500px] mx-auto hidden lg:flex items-center justify-center">
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-primary)]/10 via-[var(--color-secondary)]/10 to-transparent rounded-full blur-3xl scale-90" />
      
      {/* Central Hub */}
      <div className="relative z-10 w-full h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {/* Top Bar for Mockup */}
            <div className="absolute top-0 left-0 right-0 h-10 border-b border-[var(--border-default)] bg-[var(--surface-secondary)]/50 backdrop-blur-md flex items-center px-4 gap-2 z-20 rounded-t-2xl">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-amber-400/80" />
              <div className="w-3 h-3 rounded-full bg-green-400/80" />
            </div>

            {/* Content */}
            <div className="relative z-20 flex flex-col items-center justify-center p-8 mt-12 text-center h-full">
              {React.createElement(SHOWCASE_ITEMS[activeIndex].icon, {
                size: 64,
                strokeWidth: 1.5,
                style: { color: SHOWCASE_ITEMS[activeIndex].color },
                className: "mb-6 drop-shadow-lg"
              })}
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2 bg-[var(--surface-primary)]/50 backdrop-blur-sm px-4 py-1 rounded-full">
                {isEn ? SHOWCASE_ITEMS[activeIndex].labelEn : SHOWCASE_ITEMS[activeIndex].labelAr}
              </h3>
              <div className="w-16 h-1 rounded-full mx-auto mt-4" style={{ backgroundColor: SHOWCASE_ITEMS[activeIndex].color }} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

const ZID_AR = ['دعم للتجار وقنوات تواصل متعددة', 'مدفوعات إلكترونية وخيارات تقسيط', 'تكامل مع شركات الشحن', 'ربط منصات البيع والشركاء', 'نقاط بيع ومخزون متزامن', 'أدوات تسويق وولاء العملاء', 'تقارير وتحليلات لأداء المتجر', 'سوق تطبيقات لتوسيع أعمالك'];
const ZID_EN = ['Merchant support across multiple channels', 'Online payments and installment options', 'Shipping integrations', 'Marketplace and partner integrations', 'POS and synchronized inventory', 'Marketing and customer loyalty tools', 'Store analytics and reporting', 'An app marketplace to extend your store'];
const ZidTypewriter = ({ isEn }: { isEn: boolean }) => {
  const phrases = isEn ? ZID_EN : ZID_AR;
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { setIndex(0); setCount(0); }, [isEn]);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const phrase = phrases[index];
    const timer = window.setTimeout(() => {
      if (count < phrase.length) setCount(count + 1);
      else { setIndex((index + 1) % phrases.length); setCount(0); }
    }, count < phrase.length ? 45 : 2200);
    return () => window.clearTimeout(timer);
  }, [phrases, index, count, paused]);
  return <div className="flex min-w-0 flex-1 items-center gap-1">
    <span className="sr-only">{phrases.join('؛ ')}</span>
    <span aria-hidden="true" className="min-w-0 flex-1 min-h-[2.5em] flex items-center font-medium motion-reduce:hidden">{phrases[index].slice(0, count)}<span className="ms-0.5 border-s-2 border-[#7546ad] h-4" /></span>
    <span aria-hidden="true" className="hidden motion-reduce:block">{phrases[0]}</span>
    <button type="button" onClick={() => setPaused(p => !p)} aria-label={isEn ? (paused ? 'Resume animation' : 'Pause animation') : (paused ? 'استئناف الحركة' : 'إيقاف الحركة')} className="shrink-0 p-2 text-sm">{paused ? '▶' : 'Ⅱ'}</button>
  </div>;
};

export const Hero = () => {
  const { config, updateConfig } = useSite();
  const [showAnalyzer, setShowAnalyzer] = useState(false);
  if (!config.sections.hero) return null;

  const isEn = config.language === 'en';

  const heroTitle = isEn
    ? (config.heroTitleEn || (/[ا-ي]/.test(config.heroTitle) ? 'We Turn Your Ideas into Digital Solutions That Truly Work' : config.heroTitle))
    : config.heroTitle;

  const heroSubtitle = isEn
    ? (config.heroSubtitleEn || (/[ا-ي]/.test(config.heroSubtitle) ? 'From concept to launch, we build websites, stores, custom apps, and systems that streamline your operations and scale your business with confidence.' : config.heroSubtitle))
    : config.heroSubtitle;

  const heroButtonText = isEn
    ? (config.heroButtonTextEn || (/[ا-ي]/.test(config.heroButtonText) ? 'Start Your Project Now' : config.heroButtonText))
    : config.heroButtonText;

  return (
    <section className="relative min-h-auto pt-[calc(var(--nmolabs-header-height,105px)+1rem+env(safe-area-inset-top))] pb-14 sm:pt-[calc(var(--nmolabs-header-height,105px)+1.5rem+env(safe-area-inset-top))] sm:pb-20 md:pt-28 md:pb-16 lg:py-24 lg:min-h-screen flex items-center overflow-hidden bg-transparent nmolabs-seamless-hero" id="hero">
      {/* STORY 01 — Background World Layer */}
      <div className="nmolabs-hero-art absolute inset-0 pointer-events-none overflow-hidden z-0">
        <img
          src={STORY_ASSETS.STORY_01_HERO}
          alt=""
          role="presentation"
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-[0.28] dark:opacity-[0.42] saturate-[0.82] dark:saturate-110 transition-transform duration-1000 scale-100"
        />
      </div>

      {/* Background Gradient Field - Localized gentle contrast preservation */}
      <div className="nmolabs-hero-contrast absolute inset-0 pointer-events-none z-[2]" />
      <div className="nmolabs-hero-grid absolute inset-0 bg-grid-pattern opacity-[0.03] dark:opacity-[0.05] pointer-events-none z-[2]" />

      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 w-full flex flex-col items-center justify-center text-center">
        
        {/* Text Content with Localized Readability Protection */}
        <motion.div
           initial={{ opacity: 0, x: isEn ? -20 : 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.7 }}
           className="flex flex-col items-center text-center w-full max-w-4xl mx-auto overflow-hidden relative"
           dir={isEn ? 'ltr' : 'rtl'}
        >
          {/* Subtle localized glow/backdrop field behind headline */}
          <div className="absolute inset-0 -inset-x-6 bg-radial-glow opacity-60 dark:opacity-40 blur-2xl pointer-events-none -z-10" />

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface-primary)]/90 dark:bg-[var(--surface-secondary)]/90 border border-[var(--border-default)] text-xs sm:text-sm font-bold mb-5 text-[var(--color-primary)] shadow-sm backdrop-blur-md shrink-0 max-w-full">
            <Sparkles size={14} className="shrink-0 text-[var(--color-primary)]" />
            <span className="truncate">{isEn ? 'Tech solutions tailored for your business' : 'حلول تقنية مصممة لأعمالك'}</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-black mb-4 sm:mb-6 leading-[1.18] tracking-tight text-[var(--text-primary)] hero-text-shadow break-words w-full overflow-wrap-anywhere">
            {heroTitle}
          </h1>
          
          <div className="mb-5 sm:mb-7 min-h-[3.8rem] sm:min-h-[4.6rem] flex items-center justify-center w-full px-2">
            <div className="hero-intelligence-badge inline-flex items-center justify-center px-4 sm:px-6 py-3 sm:py-3.5 rounded-2xl border text-white text-[15px] sm:text-lg md:text-xl font-extrabold max-w-3xl text-center leading-relaxed transition-all duration-300 shadow-[var(--card-shadow-2)]">
              <DynamicTypewriter isEn={isEn} />
            </div>
          </div>

          <p className="text-base sm:text-lg md:text-xl text-[var(--text-secondary)] mb-8 sm:mb-10 leading-relaxed font-medium max-w-2xl w-full break-words mx-auto drop-shadow-sm">
            {heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <button
              onClick={() => { updateConfig({ currentRoute: 'kyc' }); window.scrollTo(0, 0); }}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-base text-white transition-all shadow-[0_8px_24px_-4px_rgba(15,98,254,0.4)] hover:shadow-[0_12px_32px_-4px_rgba(15,98,254,0.6)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              style={{ backgroundColor: 'var(--color-primary)' }}
            >
              <span>{heroButtonText}</span>
              <ArrowLeft size={18} className={isEn ? 'rotate-180 shrink-0' : 'shrink-0'} />
            </button>
            
            <button
              onClick={() => triggerBookingModal(isEn ? 'Free Consultation' : 'استشارة مجانية')}
              className="w-full sm:w-auto flex items-center justify-center px-8 py-4 rounded-full font-bold text-base text-[var(--text-primary)] bg-[var(--surface-primary)]/90 backdrop-blur-md border border-[var(--border-default)] shadow-[var(--card-shadow-1)] hover:shadow-[var(--card-shadow-2)] hover:border-[var(--border-hover)] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              {isEn ? 'Book a Free Consultation' : 'احجز استشارة مجانية'}
            </button>
          </div>

          <div className="mt-5 w-full max-w-3xl rounded-2xl border border-[#7546ad]/30 bg-[var(--surface-primary)]/90 px-3 py-3 sm:px-5 text-[var(--text-primary)]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-black text-lg text-[#7546ad]" dir="ltr">Zid</span>
                <span className="text-xs sm:text-sm font-bold">{isEn ? 'Zid Ambassador' : 'سفير زد'}</span>
              </div>
              <a href="https://safeer.zid.sa/s/ar/69168601973" target="_blank" rel="noopener noreferrer sponsored" className="shrink-0 rounded-full bg-[#7546ad] px-3 py-3 text-xs sm:text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                {isEn ? 'Start your store' : 'ابدأ متجرك على زد'}
              </a>
            </div>
            <div className="mt-2 flex items-center gap-2 text-start text-xs sm:text-sm">
              <span className="shrink-0 font-bold">{isEn ? 'Why Zid?' : 'لماذا اخترنا زد؟'}</span>
              <ZidTypewriter isEn={isEn} />
            </div>
          </div>

          {/* Secondary homepage actions: ready-made websites before free analysis. */}
          <div className="mt-5 flex w-full max-w-3xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => { updateConfig({ currentRoute: 'ready-websites' }); window.scrollTo({ top: 0, behavior: 'instant' }); }}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-full border border-[var(--color-secondary)]/45 bg-[var(--surface-primary)]/75 px-5 py-3 text-sm font-bold text-[var(--text-primary)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-secondary)] hover:bg-[var(--surface-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              <LayoutTemplate size={19} aria-hidden="true" className="shrink-0 text-[var(--color-secondary)]" />
              <span>{isEn ? 'Ready-made professional company websites' : 'مواقع احترافية جاهزة للشركات والمؤسسات'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAnalyzer(true)}
              className="inline-flex min-h-12 flex-1 items-center justify-center gap-2.5 rounded-full border border-[var(--border-default)] bg-[var(--surface-primary)]/75 px-5 py-3 text-sm font-bold text-[var(--text-primary)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:bg-[var(--surface-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              <ScanSearch size={19} aria-hidden="true" className="shrink-0 text-[var(--color-primary)]" />
              <span>{isEn ? 'Analyze your store or business now' : 'حلل متجرك أو نشاطك الآن'}</span>
            </button>
          </div>
          <ToolAnalyzerModal isOpen={showAnalyzer} onClose={() => setShowAnalyzer(false)} tool={{ name: 'فاحص SEO', locked: false, iconName: 'Search', iconColor: 'text-blue-400' }} />

          <div className="mt-8 sm:mt-10 flex items-center gap-3 text-xs sm:text-sm text-[var(--text-muted)] font-medium bg-[var(--surface-primary)]/80 dark:bg-[var(--surface-secondary)]/80 border border-[var(--border-default)] px-4 py-2.5 rounded-full shadow-sm backdrop-blur-md max-w-full">
            <div className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-pulse shrink-0" />
            <span className="truncate">{isEn ? 'Full team for design, development, systems, and growth.' : 'فريق متكامل للتصميم، التطوير، الأنظمة والنمو.'}</span>
          </div>
        </motion.div>

        
        
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer text-white/95 hover:text-white transition-colors drop-shadow-[0_2px_8px_rgba(0,0,0,0.55)]"
        onClick={() => {
          const nextSection = document.getElementById('about') || document.getElementById('services');
          if (nextSection) {
            nextSection.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
          }
        }}
      >
        <span className="text-xs font-medium tracking-widest uppercase mb-2">{isEn ? 'Scroll' : 'اكتشف المزيد'}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowLeft className={`w-5 h-5 ${isEn ? '-rotate-90' : '-rotate-90'}`} />
        </motion.div>
      </motion.div>
    </section>
  );
};
