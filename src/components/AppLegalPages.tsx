import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSite } from '../context/SiteContext';
import { productsData } from '../data/products';
import { ArrowRight, ArrowLeft, ShieldCheck, FileText, UserRoundX, LifeBuoy, Database, Cookie, CreditCard, ExternalLink, Mail } from 'lucide-react';

// Only public catalog facts are used here. App-specific operational and legal claims
// require confirmation from the application owner before a policy is released as final.
export const APP_LEGAL_KINDS = ['privacy', 'terms', 'delete-account', 'data-retention', 'cookies', 'billing', 'support'] as const;
export type AppLegalKind = typeof APP_LEGAL_KINDS[number];
export const isAppLegalKind = (value: string): value is AppLegalKind =>
  APP_LEGAL_KINDS.includes(value as AppLegalKind);

const labels: Record<AppLegalKind, { ar: string; en: string }> = {
  privacy: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' },
  terms: { ar: 'شروط الاستخدام', en: 'Terms of Service' },
  'delete-account': { ar: 'طلب حذف الحساب والبيانات', en: 'Account & Data Deletion' },
  'data-retention': { ar: 'الاحتفاظ بالبيانات', en: 'Data Retention' },
  cookies: { ar: 'ملفات تعريف الارتباط', en: 'Cookies & Similar Technologies' },
  billing: { ar: 'الاشتراكات والمدفوعات', en: 'Billing, Cancellation & Refunds' },
  support: { ar: 'الدعم والتواصل', en: 'Support & Contact' },
};

export const getAppLegalUrl = (slug: string, kind: AppLegalKind) => `/products/${encodeURIComponent(slug)}/${kind}`;

type CopySection = { heading: string; body: string[] };
const contactEmail = 'info@nmolabs.com';
const mail = (subject: string) => `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`;
const isMerchants = (slug: string) => ['smart-seller-ecommerce', 'smart-seller-branches', 'store-analysis', 'nomu-trader', 'growth-ambassador'].includes(slug);
const isFinancial = (slug: string) => ['nmo-erp', 'accounting-systems', 'nbos'].includes(slug);
const isMarketing = (slug: string) => ['ads-intelligence', 'growth-ambassador', 'nucleus'].includes(slug);

function getSections(kind: AppLegalKind, name: string, slug: string, en: boolean): CopySection[] {
  const merchant = isMerchants(slug);
  const financial = isFinancial(slug);
  const marketing = isMarketing(slug);
  if (en) {
    switch (kind) {
      case 'privacy': return [
        { heading:'1. About this product',body:[`${name} is presented by NmoLabs. This page describes the general principles that may apply to use of the product. Product-specific data flows, processors and permissions must be verified against the deployed app before this document is treated as the final privacy notice.`] },
        { heading:'2. Information potentially involved',body:[
          'Information you submit when requesting a demo, support or access may include your name, contact details, organization and the content of your request.',
          merchant?'If connected to a merchant account, store catalog, orders or customer information may be involved depending on integrations explicitly enabled by the account owner.':financial?'Business operational or financial records may be involved only when the organization elects to provide or connect them.':marketing?'Marketing-account data may be involved when an authorized user connects an advertising or analytics account.':'Operational information may be involved depending on the features actually activated.',
          'This list is a scope description, not confirmation that the current app collects every category described.'
        ]},
        { heading:'3. Purpose and access',body:['Information should be used only to provide requested functions, maintain security, communicate about support, and meet applicable legal requirements. Access to third-party data requires the appropriate authorization; never provide account passwords through this website.']},
        { heading:'4. Sharing, security, retention',body:['Service providers or integrations, if used, must be identified in the final application notice. Access controls, retention schedules, hosting locations, international transfers and deletion procedures must be validated with the deployed product before release.']},
        { heading:'5. Your choices',body:['For a privacy question, access request, correction or deletion request, contact the NmoLabs team using the support details below. Requests may require identity or account-ownership verification and may be subject to legal retention obligations.']},
      ];
      case 'terms': return [
        {heading:'1. Product and availability',body:[`${name} is a NmoLabs software product or initiative. Features and availability are described on its product page and may vary according to the development stage and any separately agreed contract.`]},
        {heading:'2. Authorized use',body:['Use only accounts and information you are authorized to access. Do not attempt to bypass authentication, access another organization’s data, disrupt service, upload unlawful material, or misuse integrations.']},
        {heading:'3. Customer responsibility',body:['You are responsible for the accuracy and authorization of information you provide, for the activity of your users, and for evaluating business decisions made using reports or AI-generated suggestions.']},
        {heading:'4. Commercial and legal terms',body:['Any subscription price, service levels, intellectual-property terms, termination conditions, warranties and liability provisions must be agreed explicitly in the applicable product order or contract. This general page does not create an undisclosed paid subscription.']},
        {heading:'5. Changes and assistance',body:['Material changes to terms should be communicated through the product or the contact method agreed with the customer. Contact support for the version of terms applicable to your contract.']},
      ];
      case 'delete-account': return [
        {heading:'How to request deletion',body:[
          `Send a request to ${contactEmail} with the subject “Delete account — ${name}”. Include the product name, account email and organization name (if applicable). Do not send passwords, API keys or identity documents unless securely requested through an approved channel.`,
          'NmoLabs will verify that the requester is authorized before any account or organization data is changed. If the account belongs to an organization, its administrator may need to authorize the request.'
        ]},
        {heading:'What can be requested',body:['You may request account closure and deletion of personal information associated with the product, where supported and legally permitted. Clarify whether your request concerns a user profile or an organization workspace.']},
        {heading:'Important limitations',body:['The exact deletion workflow, any self-service button, deletion period, backups and legally required records must be confirmed for the deployed product. Submitting a message does not mean that deletion has already occurred.']},
      ];
      case 'data-retention': return [
        {heading:'Retention principles',body:['Data should be kept only as necessary for the service, security, contractual performance and mandatory legal obligations. This is an interim public information page; it does not assert an unverified retention period.']},
        {heading:'Account closure and backups',body:['Deletion of active records and backup expiration may follow separate processes. Actual retention periods and exceptions for invoices, disputes and audit trails require confirmation with the product owner.']},
        {heading:'Ask for the applicable schedule',body:[`Contact ${contactEmail} to request the retention and deletion schedule for ${name} before connecting sensitive or regulated business data.`]},
      ];
      case 'cookies': return [
        {heading:'Browser storage',body:['Depending on how you access the product, your browser may use cookies or local storage for login sessions, preferences, security and technical operations. This does not mean every listed technology is active.']},
        {heading:'Analytics and third parties',body:['Any analytics, advertising cookies or third-party SDKs must be disclosed based on the actual deployed implementation, with the required choice controls where applicable.']},
        {heading:'Your controls',body:['You can manage browser storage through your browser settings. Blocking essential session storage may affect authentication.']},
      ];
      case 'billing': return [
        {heading:'Plans and pricing',body:['Commercial terms, if any, are determined by the selected plan or a written quotation; this page does not announce any unverified price or subscription.']},
        {heading:'Cancellation and refunds',body:['Where a paid plan exists, renewal, cancellation, refunds and payment disputes are governed by the terms disclosed at purchase and any mandatory applicable rights. Request the applicable terms before payment.']},
        {heading:'Support',body:[`For questions about billing, write to ${contactEmail} with the product name and a non-sensitive invoice reference.`]},
      ];
      case 'support': return [
        {heading:'Contact NmoLabs',body:[`Email: ${contactEmail}. Mention “${name}”, the problem and the approximate time it occurred. Do not include passwords, tokens or customer records in the email.`]},
        {heading:'Privacy and deletion inquiries',body:['Use the privacy and account-deletion links for requests related to personal data. Support may ask you to confirm that you own the relevant account.']},
        {heading:'Service availability',body:['Published support response times and operational service levels, if any, are defined in the applicable contract rather than promised on this page.']},
      ];
    }
  }
  switch (kind) {
    case 'privacy': return [
      {heading:'1. عن التطبيق',body:[`${name} أحد الأنظمة المعروضة لدى نمو لابز. توضح هذه الصفحة المبادئ العامة للتعامل مع البيانات. وقبل اعتمادها كسياسة نهائية للتطبيق، يلزم التحقق من البيانات التي يجمعها فعليًا، والصلاحيات والتكاملات ومزودي الخدمات في نسخته المنشورة.`]},
      {heading:'2. ما البيانات التي قد يتعامل معها؟',body:[
        'عند طلب تجربة أو التواصل مع الدعم، قد تقدم اسمك ووسيلة التواصل واسم المنشأة وتفاصيل الطلب.',
        merchant?'إذا فعّلت ربط متجر إلكتروني، فقد يشمل نطاق الخدمة بيانات المنتجات والطلبات والعملاء بحسب التكاملات التي يوافق عليها صاحب الحساب.':financial?'قد تُستخدم بيانات تشغيلية أو مالية تخص المنشأة عند إدخالها أو ربطها بتفويض من المسؤول.':marketing?'قد يحتاج بعض الاستخدامات بيانات الحملات أو التحليلات عند ربط حساب مصرح به من صاحبه.':'تختلف البيانات التشغيلية بحسب وظائف التطبيق التي تُفعّل فعلًا.',
        'هذه أمثلة لتحديد نطاق المراجعة، وليست تأكيدًا بأن جميع هذه البيانات تُجمع الآن.'
      ]},
      {heading:'3. لماذا تُستخدم البيانات؟',body:['يكون استخدام البيانات المرتبطة بالخدمة لتنفيذ الوظائف المطلوبة، وتقديم الدعم، وحماية الحسابات والالتزام بالمتطلبات النظامية عند انطباقها. لا يتطلب طلب الدعم مشاركة كلمات المرور أو رموز الدخول.']},
      {heading:'4. الأمان والمشاركة والاحتفاظ',body:['يجب اعتماد قائمة الجهات المستضيفة ومزودي الخدمات والتكاملات، ومكان الاستضافة، وضوابط الوصول ومدد الاحتفاظ والحذف من النسخة الفعلية للتطبيق قبل النشر القانوني النهائي.']},
      {heading:'5. حقوقك والتواصل',body:['لطلب الاطلاع أو التصحيح أو الحذف أو للاستفسار عن خصوصيتك، تواصل عبر قناة الدعم المعلنة. قد يلزم التحقق من هويتك وصلاحيتك على الحساب، وقد توجد سجلات يلزم الاحتفاظ بها نظامًا.']},
    ];
    case 'terms': return [
      {heading:'1. وصف الخدمة',body:[`${name} منتج أو نظام تقني لدى نمو لابز. الخدمات المتاحة فعليًا تعتمد على حالة تطوير التطبيق والباقات والاتفاقيات المنفصلة؛ لا تُعد الميزات المخطط لها متاحة لمجرد ذكرها في التعريف.`]},
      {heading:'2. الاستخدام المسموح',body:['استخدم الحسابات والبيانات التي تملك تصريحًا بالوصول لها فقط. يُمنع تجاوز الصلاحيات أو محاولة الوصول لبيانات الغير أو إساءة استخدام النظام أو تعطيل الخدمة.']},
      {heading:'3. مسؤولية العميل',body:['يتحمل العميل مسؤولية صحة البيانات المدخلة وتصاريح مستخدميه. تقارير التحليل والمحاكاة والذكاء الاصطناعي أدوات للمساندة، وليست ضمانًا للمبيعات أو الأرباح أو نتائج الأعمال.']},
      {heading:'4. الاشتراكات والعقود',body:['الأسعار والاشتراكات والضمانات ومستويات الدعم وآلية الإلغاء والمسؤوليات تُحدد في العرض أو العقد الخاص بالخدمة، ولا تُنشئ هذه الصفحة رسومًا أو اشتراكًا غير معلن.']},
      {heading:'5. تحديث الشروط',body:['يُبلّغ المستخدم بالتغييرات الجوهرية بالطريقة المعتمدة للتطبيق. ويمكن طلب نسخة الشروط المرتبطة بالعقد من فريق الدعم.']},
    ];
    case 'delete-account': return [
      {heading:'كيف تطلب حذف حسابك؟',body:[`راسل ${contactEmail} بعنوان «حذف الحساب — ${name}»، واذكر اسم التطبيق وبريد الحساب واسم المنشأة إذا كان حسابًا تجاريًا. لا ترسل كلمة مرور أو مفاتيح API أو مستندات هوية عبر البريد دون قناة آمنة معتمدة.`,'قبل تنفيذ أي طلب، يتم التحقق من ملكية الحساب أو التفويض. وإذا كان الحساب تابعًا لمنشأة، قد يلزم اعتماد المسؤول عنها.']},
      {heading:'وش يشمل الطلب؟',body:['تقدر تطلب إغلاق حسابك وحذف بياناتك الشخصية المرتبطة بالخدمة بالقدر المسموح والمتاح نظامًا. وضّح هل تقصد حساب مستخدم أو مساحة عمل المنشأة كاملة.']},
      {heading:'وش لازم تعرف قبل الإرسال؟',body:['طريقة الحذف الفعلية وموعد التنفيذ والنسخ الاحتياطية والسجلات الملزم بالاحتفاظ بها تحتاج تحققًا واعتمادًا لكل تطبيق. إرسال الطلب لا يعني أن الحذف تم مباشرة.']},
    ];
    case 'data-retention': return [
      {heading:'متى نحتفظ بالبيانات؟',body:['المبدأ هو الاحتفاظ بالمعلومات للفترة اللازمة لتقديم الخدمة والأمان والالتزامات التعاقدية والنظامية. هذه صفحة معلومات مبدئية ولا تتضمن مددًا غير مثبتة.']},
      {heading:'إغلاق الحساب والنسخ الاحتياطية',body:['قد تختلف معالجة البيانات النشطة عن مدة بقاء النسخ الاحتياطية، وقد تُستثنى فواتير أو سجلات نزاعات أو تدقيق من الحذف المباشر. يلزم اعتماد جدول واضح للتطبيق.']},
      {heading:'طلب التفاصيل',body:[`للاطلاع على مدد الاحتفاظ المعتمدة في ${name} قبل ربط بيانات مهمة، تواصل عبر ${contactEmail}.`]},
    ];
    case 'cookies': return [
      {heading:'وش المقصود بملفات الارتباط؟',body:['قد يستخدم التطبيق ملفات تعريف ارتباط أو تخزينًا محليًا للجلسات وتذكر الإعدادات وحماية الحساب حسب طريقة تشغيله. هذا لا يعني أن كل الأنواع مستخدمة حاليًا.']},
      {heading:'التحليلات والأطراف الأخرى',body:['أي أدوات تحليلات أو ملفات تسويقية أو SDK خارجية يلزم حصرها من النسخة الفعلية وإظهار خيارات الموافقة النظامية عند الحاجة.']},
      {heading:'التحكم من المتصفح',body:['تقدر تتحكم بملفات التخزين من إعدادات متصفحك. بعض ملفات الجلسات الأساسية قد تكون ضرورية لتسجيل الدخول.']},
    ];
    case 'billing': return [
      {heading:'الأسعار والباقات',body:['إذا كان التطبيق مدفوعًا، تُحدد الرسوم والباقات في عرض السعر أو صفحة الاشتراك المعتمدة. لا تفرض هذه الصفحة أي سعر أو تجديد تلقائي غير مثبت.']},
      {heading:'الإلغاء والاسترداد',body:['تعتمد تفاصيل التجديد والإلغاء والاسترداد على الشروط التي تظهر قبل الشراء والحقوق النظامية الواجبة. اطلب نسخة من الشروط الخاصة بالباقة قبل الدفع.']},
      {heading:'الاستفسارات المالية',body:[`للاستفسار عن فاتورة أو اشتراك، راسل ${contactEmail} مع ذكر التطبيق ورقم الفاتورة دون مشاركة بيانات دفع حساسة.`]},
    ];
    case 'support': return [
      {heading:'التواصل مع فريق نمو لابز',body:[`البريد الإلكتروني: ${contactEmail}. اذكر اسم «${name}» ووصف المشكلة ووقت حدوثها التقريبي، ولا ترفق كلمات مرور أو رموز دخول أو بيانات عملاء حساسة.`]},
      {heading:'الخصوصية وحذف الحساب',body:['إذا طلبك يتعلق ببياناتك أو حذف حسابك، استخدم الروابط المخصصة أعلاه. قد يطلب الفريق إثبات تفويضك على الحساب.']},
      {heading:'أوقات الاستجابة',body:['لا نعلن مدة استجابة أو مستوى خدمة غير مثبت. إن كان عندك عقد دعم، تُطبق المدد المتفق عليها فيه.']},
    ];
  }
}
export const AppLegalPage = ({ slug, kind }: { slug: string; kind: AppLegalKind }) => {
  const { config, updateConfig } = useSite();
  const en = config.language === 'en';
  const product = productsData.find(p => p.slug === slug);
  useEffect(() => { window.scrollTo(0, 0); }, [slug, kind]);
  if (!product) return <main className="min-h-screen pt-36 px-6 text-center"><h1 className="text-3xl font-bold">{en?'Product not found':'التطبيق غير موجود'}</h1></main>;
  const name = en ? product.titleEn : product.titleAr;
  const title = labels[kind][en ? 'en' : 'ar'];
  const sections = getSections(kind, name, slug, en);
  const ordered = APP_LEGAL_KINDS;
  const route = `products/${slug}`;
  const emailSubject = en ? `${name} — ${title}` : `${name} — ${title}`;
  return <main dir={en ? 'ltr' : 'rtl'} className="min-h-screen bg-[var(--surface-primary)] text-[var(--text-primary)] pt-28 pb-20 px-4 sm:px-6">
    <Helmet>
      <title>{title} | {name} | NmoLabs</title>
      <meta name="description" content={en ? `${title} for ${name}. Information, support contact and account data requests.` : `${title} لتطبيق ${name} من نمو لابز، مع تفاصيل التواصل والحقوق والطلبات.`}/>
      <link rel="canonical" href={`https://www.nmolabs.com${getAppLegalUrl(slug,kind)}`}/>
    </Helmet>
    <div className="max-w-4xl mx-auto">
      <button onClick={() => updateConfig({currentRoute:route})} className="inline-flex gap-2 items-center text-[var(--color-primary)] text-sm font-bold mb-8 hover:underline">
        {en ? <ArrowLeft size={18}/> : <ArrowRight size={18}/>} {en?'Back to product':'العودة لصفحة التطبيق'}
      </button>
      <div className="rounded-3xl border border-[var(--border-default)] bg-[var(--surface-secondary)] p-5 sm:p-8 md:p-12">
        <p className="text-sm font-bold text-[var(--color-primary)] mb-2">{name}</p>
        <h1 className="text-3xl md:text-4xl font-black mb-4">{title}</h1>
        <p className="text-sm text-[var(--text-secondary)] leading-7 mb-5">{en?product.summaryEn:product.summaryAr}</p>
        <div className="mb-8 rounded-xl border border-amber-400/25 bg-amber-400/10 p-4 text-sm leading-7 text-[var(--text-primary)]" role="note">
          {en?'Review notice: this is a product-specific public draft based on currently documented features. Actual permissions, processors and retention rules must be verified before declaring it a final legally approved app-store policy.':'تنويه المراجعة: هذه مسودة علنية مخصصة للتطبيق بناءً على المعلومات المتوفرة. يلزم مطابقة الصلاحيات والبيانات ومزودي الخدمات ومدد الاحتفاظ مع التطبيق الفعلي واعتماد السياسة قبل استخدامها كمستند قانوني نهائي للمتاجر.'}
        </div>
        <nav aria-label={en?'Application policies':'سياسات التطبيق'} className="flex flex-wrap gap-2 mb-10">
          {ordered.map(k => <a key={k} href={getAppLegalUrl(slug,k)} aria-current={k===kind?'page':undefined}
            onClick={e=>{e.preventDefault();updateConfig({currentRoute:`products/${slug}/${k}`})}}
            className={`text-xs sm:text-sm rounded-full border px-3 py-2 transition-colors ${k===kind?'bg-[var(--color-primary)] text-black border-transparent font-bold':'border-[var(--border-default)] hover:border-[var(--color-primary)]'}`}>{labels[k][en?'en':'ar']}</a>)}
        </nav>
        <div className="space-y-8">
          {sections.map((section,i)=><section key={i} className="border-t border-[var(--border-default)] pt-6">
            <h2 className="text-lg sm:text-xl font-extrabold mb-3">{section.heading}</h2>
            {section.body.map((paragraph,j)=><p key={j} className="text-[var(--text-secondary)] text-sm sm:text-base leading-8 mb-3">{paragraph}</p>)}
          </section>)}
        </div>
        <div className="mt-10 p-5 rounded-2xl border border-[var(--border-default)]">
          <div className="flex items-center gap-2 mb-2"><Mail size={20} className="text-[var(--color-primary)]"/><strong>{en?'Contact':'التواصل'}</strong></div>
          <a className="text-[var(--color-primary)] underline break-all" href={mail(emailSubject)}>{contactEmail}</a>
          <p className="text-[var(--text-secondary)] text-xs mt-3">{en?'State the product and request type in your email. Do not include credentials.':'اذكر اسم التطبيق ونوع الطلب في رسالتك. لا ترسل بيانات الدخول.'}</p>
        </div>
      </div>
    </div>
  </main>;
};

export const AppLegalLinks = ({ slug, className = '' }: {slug: string; className?: string}) => {
  const { config, updateConfig } = useSite();
  const en = config.language === 'en';
  const icons: Record<AppLegalKind, React.ReactNode> = {
    privacy: <ShieldCheck size={18}/>, terms:<FileText size={18}/>, 'delete-account':<UserRoundX size={18}/>,
    'data-retention':<Database size={18}/>, cookies:<Cookie size={18}/>, billing:<CreditCard size={18}/>, support:<LifeBuoy size={18}/>,
  };
  return <section className={className} aria-label={en?'Policies and support':'السياسات والدعم'} dir={en?'ltr':'rtl'}>
    <h2 className="text-2xl sm:text-3xl font-black mb-3">{en?'Policies and app support':'سياسات التطبيق والدعم'}</h2>
    <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-7 mb-5">{en?'Independent links for product information, app-store disclosures and support requests.':'روابط مستقلة لسياسات التطبيق وطلبات الخصوصية وحذف الحساب والدعم، قابلة للنسخ والمشاركة.'}</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {APP_LEGAL_KINDS.map(kind=><a key={kind} href={getAppLegalUrl(slug,kind)}
        onClick={e=>{e.preventDefault();updateConfig({currentRoute:`products/${slug}/${kind}`})}}
        className="flex items-center gap-3 rounded-xl border border-[var(--border-default)] bg-[var(--surface-secondary)] p-4 hover:border-[var(--color-primary)] transition-colors text-sm font-bold">
        <span className="text-[var(--color-primary)]">{icons[kind]}</span>{labels[kind][en?'en':'ar']}<ExternalLink size={14} className="ms-auto opacity-60"/>
      </a>)}
    </div>
  </section>;
};
