import React, { Suspense, lazy, useEffect } from 'react';
import { SiteProvider, useSite } from './context/SiteContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BookingModal } from './components/BookingModal';
import { MouseParticles } from './components/MouseParticles';
import { motion, useScroll, useSpring } from 'motion/react';
import { COMMON_SCHEMAS, generateWebPageSchema, siteMetadata } from './lib/schemas';
import { pageMetadata } from './lib/metadata';
import { Helmet } from 'react-helmet-async';
import { InteractiveBackground } from './components/InteractiveBackground';

import { WhatsAppWidget } from './components/WhatsAppWidget';
import { BackToTop } from './components/BackToTop';
import { SectionDivider } from './components/SectionDivider';

const StoryCustomSolutions = lazy(() => import('./components/storytelling/StoryCustomSolutions').then(module => ({ default: module.StoryCustomSolutions })));
const StoryEcommerce = lazy(() => import('./components/storytelling/StoryEcommerce').then(module => ({ default: module.StoryEcommerce })));
const StoryWebsites = lazy(() => import('./components/storytelling/StoryWebsites').then(module => ({ default: module.StoryWebsites })));
const StoryGrowthCampaigns = lazy(() => import('./components/storytelling/StoryGrowthCampaigns').then(module => ({ default: module.StoryGrowthCampaigns })));
const StorySocialPresence = lazy(() => import('./components/storytelling/StorySocialPresence').then(module => ({ default: module.StorySocialPresence })));
const StoryBigVision = lazy(() => import('./components/storytelling/StoryBigVision').then(module => ({ default: module.StoryBigVision })));

const HomeEssentials = lazy(() => import('./components/HomeEssentials').then(m => ({ default:m.HomeEssentials })));
const HomeShowcases = lazy(() => import('./components/HomeShowcases').then(m => ({ default:m.HomeShowcases })));
const HomeServices = lazy(() => import('./components/HomeServices').then(m => ({ default:m.HomeServices })));
const HomeAuditCTA = lazy(() => import('./components/HomeAuditCTA').then(m => ({ default:m.HomeAuditCTA })));
const ServicesPortal = lazy(() => import('./components/ServicesPortal').then(m => ({ default:m.ServicesPortal })));
const Services = lazy(() => import('./components/Services').then(module => ({ default: module.Services })));
const WhyChooseUs = lazy(() => import('./components/WhyChooseUs').then(module => ({ default: module.WhyChooseUs })));
const Solutions = lazy(() => import('./components/Solutions').then(module => ({ default: module.Solutions })));
const EcommerceSaas = lazy(() => import('./components/EcommerceSaas').then(module => ({ default: module.EcommerceSaas })));
const WhatToBuild = lazy(() => import('./components/WhatToBuild').then(module => ({ default: module.WhatToBuild })));
const ToolsGrid = lazy(() => import('./components/ToolsGrid').then(module => ({ default: module.ToolsGrid })));
const Workflow = lazy(() => import('./components/Workflow').then(module => ({ default: module.Workflow })));
const Testimonials = lazy(() => import('./components/Testimonials').then(module => ({ default: module.Testimonials })));
const FAQ = lazy(() => import('./components/FAQ').then(module => ({ default: module.FAQ })));
const Blog = lazy(() => import('./components/Blog').then(module => ({ default: module.Blog })));
const HiddenTrigger = lazy(() => import('./components/HiddenTrigger').then(module => ({ default: module.HiddenTrigger })));
const AdminPanel = lazy(() => import('./components/AdminPanel').then(module => ({ default: module.AdminPanel })));
const Footer = lazy(() => import('./components/Footer').then(module => ({ default: module.Footer })));

const PrivacyPolicy = lazy(() => import('./components/Policies').then(module => ({ default: module.PrivacyPolicy })));
const TermsOfService = lazy(() => import('./components/Policies').then(module => ({ default: module.TermsOfService })));
const CookiePolicy = lazy(() => import('./components/Policies').then(module => ({ default: module.CookiePolicy })));
const Disclaimer = lazy(() => import('./components/Policies').then(module => ({ default: module.Disclaimer })));
const WorkPage = lazy(() => import('./components/WorkPage').then(module => ({ default: module.WorkPage })));
const ProjectDetailsPage = lazy(() => import('./components/ProjectDetailsPage').then(module => ({ default: module.ProjectDetailsPage })));
const WorkPreview = lazy(() => import('./components/WorkPreview').then(module => ({ default: module.WorkPreview })));
const ProductsPage = lazy(() => import('./components/ProductsPage').then(module => ({ default: module.ProductsPage || module.default })));
const ProductsPreview = lazy(() => import('./components/ProductsPreview').then(module => ({ default: module.ProductsPreview })));
const ProductDetailsPage = lazy(() => import('./components/ProductDetailsPage').then(module => ({ default: module.ProductDetailsPage || module.default })));
const AppLegalPage = lazy(() => import('./components/AppLegalPages').then(module => ({ default: module.AppLegalPage })));
import { isAppLegalKind } from './components/AppLegalPages';
const ServiceDetailsPage = lazy(() => import('./components/ServiceDetailsPage').then(module => ({ default: module.ServiceDetailsPage })));

const FounderPage = lazy(() => import('./components/FounderPage').then(module => ({ default: module.FounderPage })));
const AboutPage = lazy(() => import('./components/AboutPage').then(module => ({ default: module.AboutPage })));
const BrandAssetsPage = lazy(() => import('./components/BrandAssetsPage').then(module => ({ default: module.BrandAssetsPage })));
const InnovationLabPage = lazy(() => import('./components/InnovationLabPage').then(module => ({ default: module.InnovationLabPage })));const ExperimentDetailsPage = lazy(() => import('./components/ExperimentDetailsPage').then(module => ({ default: module.ExperimentDetailsPage })));
const StartProjectPage = lazy(() => import('./components/StartProjectPage').then(module => ({ default: module.StartProjectPage })));
const ReadyWebsitesPage = lazy(() => import('./components/ReadyWebsitesPage').then(module => ({ default: module.ReadyWebsitesPage })));
const DiscoveryPortal = lazy(() => import('./components/DiscoveryPortal').then(module => ({ default: module.DiscoveryPortal })));
const NotFoundPage = lazy(() => import('./components/NotFoundPage').then(module => ({ default: module.NotFoundPage })));
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[99999] origin-left pointer-events-none"
      style={{ 
        scaleX, 
        backgroundColor: 'var(--color-brand-blue-val, #4F8EF7)',
        boxShadow: '0 0 10px var(--color-brand-blue-val, #4F8EF7), 0 0 5px var(--color-brand-blue-val, #4F8EF7)'
      }}
    />
  );
};

const CustomSection: React.FC<{ id: string, title: string, content: string }> = ({ id, title, content }) => {
  return (
    <section className="py-24 relative overflow-hidden" id={id}>
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">{title}</h2>
          <div className="w-24 h-1 bg-brand-blue mx-auto rounded-full mb-8"></div>
        </motion.div>
        
        <div className="bg-black/40 shadow-[inset_0_4px_12px_rgba(0,0,0,0.8),0_1px_1px_rgba(255,255,255,0.05)] border border-black/80 p-8 md:p-12 rounded-3xl text-center text-gray-300 leading-relaxed text-lg max-w-4xl mx-auto">
          {content}
          
          <div className="mt-8 flex justify-center">
            <div className="text-xs bg-brand-blue/10 text-brand-blue px-3 py-1 rounded-full border border-brand-blue/20">
              Generated by AI Tools
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MainContent = () => {
  const { config } = useSite();

  const homeOrder = ['hero','auditCTA','homeServices','homeShowcases','whyUs','homeEssentials'];
  const enabledSectionIds = homeOrder.filter(id => {
    if (config.sections[id] === false) return false;
    return true;
  });

  const renderSection = (id: string) => {
    if (config.sections[id] === false) return null;

    switch (id) {
      case 'hero': return <Hero key={id} />;
      case 'auditCTA': return <Suspense key={id} fallback={null}><HomeAuditCTA /></Suspense>;
      case 'homeServices': return <Suspense key={id} fallback={<div className="h-72" />}><HomeServices /></Suspense>;
      case 'homeShowcases': return <Suspense key={id} fallback={<div className="h-72" />}><HomeShowcases /></Suspense>;
      case 'homeEssentials': return <Suspense key={id} fallback={<div className="h-72" />}><HomeEssentials /></Suspense>;
      case 'storySolutions': return <Suspense key={id} fallback={<div className="h-96" />}><StoryCustomSolutions /></Suspense>;
      case 'storyEcommerce': return <Suspense key={id} fallback={<div className="h-96" />}><StoryEcommerce /></Suspense>;
      case 'storyWebsites': return <Suspense key={id} fallback={<div className="h-96" />}><StoryWebsites /></Suspense>;
      case 'storyGrowth': return <Suspense key={id} fallback={<div className="h-96" />}><StoryGrowthCampaigns /></Suspense>;
      case 'storySocial': return <Suspense key={id} fallback={<div className="h-96" />}><StorySocialPresence /></Suspense>;
      case 'storyBigVision': return <Suspense key={id} fallback={<div className="h-96" />}><StoryBigVision /></Suspense>;
      case 'whatToBuild': return <Suspense key={id} fallback={<div className="h-96" />}><WhatToBuild /></Suspense>;
      case 'services': return <Suspense key={id} fallback={<div className="h-96" />}><Services /></Suspense>;
      case 'workPreview': return <Suspense key={id} fallback={<div className="h-96" />}><WorkPreview /></Suspense>;
      case 'productsPreview': return <Suspense key={id} fallback={<div className="h-96" />}><ProductsPreview /></Suspense>;
      case 'whyUs': return <Suspense key={id} fallback={<div className="h-96" />}><WhyChooseUs /></Suspense>;
      case 'solutions': return <Suspense key={id} fallback={<div className="h-96" />}><Solutions /></Suspense>;
      case 'ecommerce': return <Suspense key={id} fallback={<div className="h-96" />}><EcommerceSaas /></Suspense>;
      case 'tools': return <Suspense key={id} fallback={<div className="h-96" />}><ToolsGrid /></Suspense>;
      case 'workflow': return <Suspense key={id} fallback={<div className="h-96" />}><Workflow /></Suspense>;
      case 'testimonials': return <Suspense key={id} fallback={<div className="h-96" />}><Testimonials /></Suspense>;
      case 'faq': return <Suspense key={id} fallback={<div className="h-96" />}><FAQ /></Suspense>;
      case 'blog': return <Suspense key={id} fallback={<div className="h-96" />}><Blog /></Suspense>;
      default:
        const customSec = config.customSections?.find(s => s.id === id);
        if (customSec) {
          return <CustomSection key={id} id={customSec.id} title={customSec.title} content={customSec.content} />;
        }
        return null;
    }
  };

  return (
    <main>
      {enabledSectionIds.map((id, index) => {
        const sectionElement = renderSection(id);
        if (!sectionElement) return null;

        return (
          <React.Fragment key={id}>
            {sectionElement}
            {index < enabledSectionIds.length - 1 && (
              <SectionDivider key={`divider-${id}`} />
            )}
          </React.Fragment>
        );
      })}
    </main>
  );
};

export default function App() {
  return (
    <SiteProvider>
      <AppContent />
    </SiteProvider>
  );
}

function AppContent() {
  const { config } = useSite();
  const isHome = config.currentRoute === 'home' || !config.currentRoute;
  const isEn = config.language === 'en';

  const routeKey = config.currentRoute || 'home';
  let metaRaw = pageMetadata[routeKey as keyof typeof pageMetadata];

  // Dynamic fallback for sub-routes (e.g. work/slug, products/slug, services/slug)
  if (!metaRaw) {
    if (routeKey.startsWith('work/')) {
      const slug = routeKey.split('/')[1];
      metaRaw = {
        title: `تفاصيل المشروع (${slug}) | أعمال NMOLABS`,
        titleAr: `تفاصيل المشروع (${slug}) | أعمال NMOLABS`,
        titleEn: `Project Details (${slug}) | NmoLabs Portfolio`,
        description: 'دراسة حالة تفصيلية لمشروع رقمي تم تطويره وتشغيله بواسطة NmoLabs في السوق السعودي.',
        descriptionAr: 'دراسة حالة تفصيلية لمشروع رقمي تم تطويره وتشغيله بواسطة NmoLabs في السوق السعودي.',
        descriptionEn: 'Detailed case study of a digital project developed and deployed by NmoLabs for the Saudi market.'
      };
    } else if (routeKey.startsWith('products/')) {
      const slug = routeKey.split('/')[1];
      metaRaw = {
        title: `نظام ${slug.toUpperCase()} | منتجات NMOLABS السحابية`,
        titleAr: `نظام ${slug.toUpperCase()} | منتجات NMOLABS السحابية`,
        titleEn: `${slug.toUpperCase()} System | NmoLabs Cloud Platforms`,
        description: 'حل برمجي سحابي متطور مصمم خصيصاً للشركات لرفع كفاءة العمليات والمبيعات.',
        descriptionAr: 'حل برمجي سحابي متطور مصمم خصيصاً للشركات لرفع كفاءة العمليات والمبيعات.',
        descriptionEn: 'Advanced cloud software solution engineered by NmoLabs for enterprise scale and operational efficiency.'
      };
    } else if (['services/ecommerce','services/websites','services/software'].includes(routeKey)) {
      const entries: Record<string, {ar:string,en:string,arDesc:string,enDesc:string}> = {
        'services/ecommerce': {ar:'إنشاء وتطوير المتاجر الإلكترونية | نمو لابز',en:'E-commerce Store Development | NmoLabs',arDesc:'إنشاء وتطوير المتاجر الإلكترونية على سلة وزد في السعودية. باقات تأسيس ونمو وخدمات مخصصة حسب احتياجك.',enDesc:'Build and improve online stores in Saudi Arabia with custom services and growth packages.'},
        'services/websites': {ar:'تصميم مواقع الشركات والصفحات التعريفية | نمو لابز',en:'Corporate Websites & Landing Pages | NmoLabs',arDesc:'تصميم وتطوير مواقع المؤسسات والشركات وصفحات الهبوط في السعودية، مع باقات إنشاء وتطوير وخدمات حسب الطلب.',enDesc:'Custom corporate websites and landing pages for businesses in Saudi Arabia.'},
        'services/software': {ar:'برمجة التطبيقات والأنظمة المخصصة للشركات | نمو لابز',en:'Custom Software & Mobile Applications | NmoLabs',arDesc:'تطوير تطبيقات الجوال وبرمجيات الأعمال والأنظمة المحاسبية وERP وCRM والتكاملات والأتمتة في السعودية.',enDesc:'Tailored business systems, ERP, CRM, mobile apps and automation in Saudi Arabia.'}
      };
      const e=entries[routeKey];
      metaRaw={title:e.ar,titleAr:e.ar,titleEn:e.en,description:e.arDesc,descriptionAr:e.arDesc,descriptionEn:e.enDesc};
    } else if (routeKey.startsWith('services/')) {
      metaRaw = pageMetadata.services;
    } else if (routeKey.startsWith('innovation-lab/')) {
      metaRaw = pageMetadata['innovation-lab'];
    } else {
      metaRaw = pageMetadata.home;
    }
  }

  const meta = {
    title: isEn ? ((metaRaw as any).titleEn || metaRaw.title) : ((metaRaw as any).titleAr || metaRaw.title),
    description: isEn ? ((metaRaw as any).descriptionEn || metaRaw.description) : ((metaRaw as any).descriptionAr || metaRaw.description)
  };

  const canonicalPath = routeKey === 'home' ? '' : `/${routeKey}`;
  const canonicalUrl = `${siteMetadata.url}${canonicalPath}`;

  // Direct DOM synchronization for robust client-side SPA navigation across all browsers
  useEffect(() => {
    document.title = meta.title;

    const updateMetaTag = (selector: string, content: string) => {
      let tag = document.querySelector(selector);
      if (tag) {
        tag.setAttribute('content', content);
      }
    };

    updateMetaTag('meta[name="description"]', meta.description);
    updateMetaTag('meta[property="og:title"]', meta.title);
    updateMetaTag('meta[property="og:description"]', meta.description);
    updateMetaTag('meta[name="twitter:title"]', meta.title);
    updateMetaTag('meta[name="twitter:description"]', meta.description);
  }, [meta.title, meta.description]);

  const schemas = [
    generateWebPageSchema(meta.title, meta.description),
    COMMON_SCHEMAS.erp,
    COMMON_SCHEMAS.crm,
    COMMON_SCHEMAS.ecommerce,
    COMMON_SCHEMAS.webDev,
    COMMON_SCHEMAS.apps
  ];

  return (
    <div className="nmolabs-cinematic-layout relative isolate min-h-screen selection:bg-[var(--color-secondary)] selection:text-white pb-20 transition-colors duration-300">
      {config.currentRoute !== 'kyc' && <InteractiveBackground />}
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="NMOLABS | نمو لابز" />
        <meta property="og:locale" content={isEn ? "en_US" : "ar_SA"} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <script type="application/ld+json">{JSON.stringify(schemas)}</script>
      </Helmet>
      <ScrollProgress />
      {config.currentRoute !== 'kyc' && <Header />}
      
      {isHome ? (
        <MainContent />
      ) : config.currentRoute === 'about' ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <AboutPage />
        </Suspense>
      ) : config.currentRoute === 'work' ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <WorkPage />
        </Suspense>
      ) : config.currentRoute?.startsWith('work/') ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <ProjectDetailsPage slug={config.currentRoute.split('/')[1]} />
        </Suspense>
      ) : (config.currentRoute === 'brand' || config.currentRoute === 'brand-assets') ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <BrandAssetsPage />
        </Suspense>
      ) : config.currentRoute === 'founder' ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <FounderPage />
        </Suspense>
      ) : config.currentRoute === 'innovation-lab' ? (        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>          <InnovationLabPage />        </Suspense>      ) : config.currentRoute?.startsWith('innovation-lab/') ? (        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>          <ExperimentDetailsPage />        </Suspense>      ) : config.currentRoute === 'kyc' ? (<Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}><DiscoveryPortal /></Suspense>) : config.currentRoute === 'products' ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <ProductsPage />
        </Suspense>
      ) : config.currentRoute?.startsWith('products/') && config.currentRoute.split('/').length === 3 && isAppLegalKind(config.currentRoute.split('/')[2]) ? (
        <Suspense fallback={<div className="min-h-screen pt-36 text-center">Loading...</div>}>
          <AppLegalPage slug={config.currentRoute.split('/')[1]} kind={config.currentRoute.split('/')[2] as import('./components/AppLegalPages').AppLegalKind}/>
        </Suspense>
      ) : config.currentRoute?.startsWith('products/') ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <ProductDetailsPage slug={config.currentRoute.split('/')[1]} />
        </Suspense>
      ) : config.currentRoute === 'services' ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <div className="pt-24 min-h-screen"><HomeServices /></div>
        </Suspense>
      ) : ['services/ecommerce','services/websites','services/software'].includes(config.currentRoute || '') ? (
        <Suspense fallback={<div className="min-h-screen pt-32 text-center">جاري تحميل الخدمات…</div>}>
          <ServicesPortal key={config.currentRoute} kind={config.currentRoute!.split('/')[1] as 'ecommerce' | 'websites' | 'software'} />
        </Suspense>
      ) : config.currentRoute?.startsWith('services/') ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <ServiceDetailsPage slug={config.currentRoute.split('/')[1]} />
        </Suspense>
      ) : config.currentRoute === 'blog' ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <div className="pt-24 min-h-screen">
            <Blog />
          </div>
        </Suspense>
      ) : config.currentRoute === 'faq' ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <div className="pt-24 min-h-screen">
            <FAQ />
          </div>
        </Suspense>
      ) : config.currentRoute === 'ready-websites' ? (
        <Suspense fallback={<div className="min-h-screen pt-32 text-center text-[var(--text-secondary)]">جاري تحميل المواقع الجاهزة…</div>}>
          <ReadyWebsitesPage />
        </Suspense>
      ) : config.currentRoute === 'start-project' ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <StartProjectPage />
        </Suspense>
      ) : ['privacy', 'terms', 'cookies', 'disclaimer'].includes(config.currentRoute) ? (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <div className="pt-32 pb-24 px-6 max-w-4xl mx-auto min-h-screen">
            {config.currentRoute === 'privacy' && <PrivacyPolicy />}
            {config.currentRoute === 'terms' && <TermsOfService />}
            {config.currentRoute === 'cookies' && <CookiePolicy />}
            {config.currentRoute === 'disclaimer' && <Disclaimer />}
          </div>
        </Suspense>
      ) : (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center pt-24"><div className="w-10 h-10 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div></div>}>
          <NotFoundPage />
        </Suspense>
      )}
      
      <Suspense fallback={null}>
        {config.currentRoute !== 'kyc' && <Footer />}
      </Suspense>

      {/* Hidden Admin Features */}
      <Suspense fallback={null}>
        <HiddenTrigger />
        <AdminPanel />
      </Suspense>

      {/* Global Consult Booking Dialog */}
      {config.currentRoute !== 'kyc' && <BookingModal />}
      
      {/* Visual Effects */}
      <MouseParticles />
      {config.currentRoute !== 'kyc' && <WhatsAppWidget />}
      <BackToTop />
    </div>
  );
}
