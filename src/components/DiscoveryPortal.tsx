
import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronDown, ChevronUp, Send, Phone, LockKeyhole, Loader2, ExternalLink } from "lucide-react";
import { useSite } from "../context/SiteContext";
import { getWhatsAppUrl } from "../lib/utils";
import { submitKYCForm, type KYCSubmissionPayload } from "../services/kycSubmissionService";

type Path = { id:string; title:string; choices:string[] };
type Category = { id:string; title:string; paths:Path[] };
const CATEGORIES: Category[] = [{"id":"cat0","title":"المتاجر الإلكترونية","paths":[{"id":"store-new","title":"إنشاء متجر إلكتروني","choices":["أرغب في الخدمة الأساسية","إضافة المنتجات والصور والأوصاف","ربط التطبيقات والخدمات المساندة","تجهيز المتجر للبيع والطلبات","تهيئة الحسابات الإعلانية","إدارة الحملات الإعلانية","تحسين الظهور في محركات البحث","إنشاء وتحسين ملف النشاط التجاري على Google","تأسيس حسابات التواصل الاجتماعي","إدارة حسابات التواصل الاجتماعي","النشر على تيك توك وإنستغرام ووسائل التواصل","تصوير وتصميم المحتوى والفيديوهات الإعلانية"]},{"id":"store-existing","title":"تطوير وإدارة متجر قائم","choices":["أرغب في الخدمة الأساسية","تحسين واجهة المتجر وتجربة الشراء","إضافة وتعديل المنتجات وتحسينها","إدارة المتجر والمخزون والطلبات","ربط التطبيقات والخدمات المساندة","زيادة مبيعات المتجر وتوسيع قنوات البيع","تهيئة الحسابات الإعلانية","إدارة الحملات الإعلانية","تحسين الظهور في محركات البحث","إنشاء وتحسين ملف النشاط التجاري على Google","تأسيس حسابات التواصل الاجتماعي","إدارة حسابات التواصل الاجتماعي","النشر على تيك توك وإنستغرام ووسائل التواصل","تصوير وتصميم المحتوى والفيديوهات الإعلانية"]}]},{"id":"cat1","title":"المواقع الإلكترونية","paths":[{"id":"web-new","title":"إنشاء موقع إلكتروني تعريفي","choices":["أرغب في الخدمة الأساسية","عرض الخدمات والأعمال","استقبال طلبات العملاء","ربط التطبيقات والخدمات المساندة","تهيئة الحسابات الإعلانية","إدارة الحملات الإعلانية","تحسين الظهور في محركات البحث","إنشاء وتحسين ملف النشاط التجاري على Google","تأسيس حسابات التواصل الاجتماعي","إدارة حسابات التواصل الاجتماعي","النشر على تيك توك وإنستغرام ووسائل التواصل","تصوير وتصميم المحتوى والفيديوهات الإعلانية"]},{"id":"web-existing","title":"تطوير وتحسين موقع قائم","choices":["أرغب في الخدمة الأساسية","تحسين تصميم الموقع وتجربة المستخدم","تحديث الصفحات والمحتوى","تحسين السرعة والجوال","ربط التطبيقات والخدمات المساندة","تهيئة الحسابات الإعلانية","إدارة الحملات الإعلانية","تحسين الظهور في محركات البحث","إنشاء وتحسين ملف النشاط التجاري على Google","تأسيس حسابات التواصل الاجتماعي","إدارة حسابات التواصل الاجتماعي","النشر على تيك توك وإنستغرام ووسائل التواصل","تصوير وتصميم المحتوى والفيديوهات الإعلانية"]}]},{"id":"cat2","title":"التطبيقات والذكاء الاصطناعي","paths":[{"id":"app","title":"إنشاء أو تطوير تطبيق جوال","choices":["أرغب في الخدمة الأساسية","تطبيق للمتجر أو الطلبات","تطبيق لعرض الخدمات والعملاء","ربط التطبيق بالموقع أو المتجر","تحسين تطبيق قائم"]},{"id":"ai","title":"تطبيقات وحلول الذكاء الاصطناعي","choices":["أرغب في الخدمة الأساسية","مساعد ذكي للعملاء","أتمتة الأعمال والمهام المتكررة","حلول ذكاء اصطناعي مخصصة","ربط الذكاء الاصطناعي بالموقع أو النظام"]}]},{"id":"cat3","title":"الأنظمة وإدارة الأعمال","paths":[{"id":"erp","title":"إنشاء نظام ERP شامل","choices":["أرغب في الخدمة الأساسية","إدارة المبيعات والمخزون","إدارة المالية والفواتير","إدارة الموظفين والعمليات","ربط الأنظمة والتطبيقات"]},{"id":"internal","title":"إنشاء نظام داخلي مخصص","choices":["أرغب في الخدمة الأساسية","إدارة العملاء والطلبات","إدارة الفريق والمهام","أتمتة العمليات","تطوير نظام قائم وربطه بالخدمات"]}]},{"id":"cat4","title":"تطوير مشروع قائم","paths":[{"id":"growth","title":"تطوير وتنمية نشاط قائم","choices":["أرغب في الخدمة الأساسية","استشارة وتحديد فرص النمو","تحسين حضور النشاط الرقمي","زيادة المبيعات والوصول للعملاء","تطوير تجربة العميل","تهيئة الحسابات الإعلانية","إدارة الحملات الإعلانية","تحسين الظهور في محركات البحث","إنشاء وتحسين ملف النشاط التجاري على Google","تأسيس حسابات التواصل الاجتماعي","إدارة حسابات التواصل الاجتماعي","النشر على تيك توك وإنستغرام ووسائل التواصل","تصوير وتصميم المحتوى والفيديوهات الإعلانية"]}]}];
const WHATSAPP_PHONE = "966500804990";
const pathEntries = CATEGORIES.flatMap(category => category.paths.map(path => ({ ...path, category: category.title })));
type Answers = Record<string, Record<number,"yes"|"no">>;

export const DiscoveryPortal: React.FC = () => {
  const {config} = useSite();
  const [page,setPage] = useState<1|2>(1);
  const [category,setCategory] = useState(CATEGORIES[0].id);
  const [openPath,setOpenPath] = useState<string|null>(null);
  const [answers,setAnswers] = useState<Answers>({});
  const [name,setName] = useState("");
  const [company,setCompany] = useState("");
  const [phone,setPhone] = useState("");
  const [email,setEmail] = useState("");
  const [note,setNote] = useState("");
  const [consent,setConsent] = useState(false);
  const [sending,setSending] = useState(false);
  const [response,setResponse] = useState<{ok:boolean;id?:string;message:string}|null>(null);

  const selected = useMemo(() => pathEntries.map(path => ({
    ...path,
    needs: path.choices.filter((_,i)=>answers[path.id]?.[i]==="yes")
  })).filter(path=>path.needs.length>0),[answers]);
  const yesCount = selected.reduce((total,path)=>total+path.needs.length,0);
  const setAnswer = (pathId:string,index:number,value:"yes"|"no") => {
    setAnswers(current=>({...current,[pathId]:{...current[pathId],[index]:value}}));
    setResponse(null);
  };
  const formatRequest = (path:typeof selected[number],index:number) =>
    `${index+1}. ${path.title}\n${path.needs.map(x=>"   • "+x).join("\n")}`;
  const messageFor = (paths:typeof selected,requestId?:string) =>
    ["طلب خدمات — نمو لابس",requestId?"رقم الطلب: "+requestId:"",
      "الاسم: "+(name.trim()||"غير مدخل"),company.trim()?"النشاط: "+company.trim():"",
      "الجوال: "+(phone.trim()||"غير مدخل"),email.trim()?"البريد: "+email.trim():"",
      "","الخدمات المطلوبة:",...paths.map(formatRequest),note.trim()?"ملاحظات: "+note.trim():""
    ].filter(Boolean).join("\n");
  const openWhatsApp = (paths:typeof selected) => {
    if(!paths.length)return;
    window.open(getWhatsAppUrl(WHATSAPP_PHONE,messageFor(paths,response?.id)),"_blank","noopener,noreferrer");
  };
  const normalizeDigits = (value:string) => value.replace(/[٠-٩]/g,x=>String(x.charCodeAt(0)-1632)).replace(/[۰-۹]/g,x=>String(x.charCodeAt(0)-1776));
  const phoneValid = /^\+?[0-9]{8,15}$/.test(normalizeDigits(phone).replace(/[\s\-()]/g,""));
  const emailValid = !email.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const valid = selected.length>0 && name.trim().length>=2 && phoneValid && emailValid && consent;
  const submit = async () => {
    if(!valid || sending)return;
    setSending(true);setResponse(null);
    const id = "NML-"+crypto.randomUUID().slice(0,8).toUpperCase();
    const payload:KYCSubmissionPayload = {
      submission_id:id,submitted_at:new Date().toISOString(),language:config.language,completion_percentage:100,
      primary_service:selected.map(x=>x.title).join(" | "),
      selected_subservices:selected.map(x=>x.needs.join("، ")).join(" | "),
      client_information:{name:name.trim(),phone:normalizeDigits(phone.trim()),email:email.trim()},
      business_information:{company:company.trim()},
      project_information:{description:messageFor(selected),budget:"",timeline:""},
      platform_information:"",content_information:"",attachments_information:"",approval_response_time:"",
      answers:{form_version:"kyc-two-step-paths-v1",selected_paths:JSON.stringify(selected.map(x=>({id:x.id,title:x.title,needs:x.needs}))),notes:note.trim()}
    };
    try {
      const result=await submitKYCForm(payload);
      if(result.success===true) setResponse({ok:true,id:result.submission_id||id,message:"وصلنا طلبك بنجاح. يراجعه فريق نمو لابس للتواصل معك."});
      else setResponse({ok:false,message:result.message||"تعذر إرسال الطلب، بياناتك واختياراتك ما زالت محفوظة هنا."});
    }catch{
      setResponse({ok:false,message:"تعذر الاتصال، حاول مرة أخرى دون إعادة إدخال البيانات."});
    }finally{setSending(false);}
  };

  return <div dir="rtl" className="relative min-h-screen bg-[#F8FAFC] px-4 pt-28 pb-28 text-[#0F172A] sm:px-6 sm:pt-32">
    <main className="mx-auto max-w-5xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div><div className="text-sm font-extrabold text-[#1D4ED8]">نمو لابس | اعرف عميلك</div>
          <h1 className="mt-1 text-2xl font-black sm:text-4xl">خلّنا نفهم احتياجك خطوة بخطوة</h1>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[#475569]">اختر نوع مشروعك، وافتح الخدمة المناسبة وحدد ما تحتاجه. ما تحتاج تعرف مصطلحات تقنية أو تكتب وصفًا طويلًا.</p></div>
        <a href="/" className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-bold text-[#0F172A]">العودة للموقع</a>
      </div>
      <div className="mb-6 grid grid-cols-2 gap-2" aria-label="تقدم النموذج">
        <div className={"rounded-lg px-3 py-3 text-center text-sm font-extrabold "+(page===1?"bg-[#1D4ED8] text-white":"bg-[#DBEAFE] text-[#1E40AF]")}>١. اختر احتياجاتك</div>
        <div className={"rounded-lg px-3 py-3 text-center text-sm font-extrabold "+(page===2?"bg-[#1D4ED8] text-white":"bg-white text-[#475569] border border-[#CBD5E1]")}>٢. راجع الطلب وتواصل</div>
      </div>
      {page===1 ? <>
        <section aria-label="نوع المشروع" className="rounded-2xl border border-[#CBD5E1] bg-white p-3 sm:p-5">
          <h2 className="mb-3 text-lg font-black">أولًا: وش نوع مشروعك؟</h2>
          <div className="flex gap-2 overflow-x-auto pb-2 snap-x" role="tablist" aria-label="مجالات المشاريع">
            {CATEGORIES.map(cat=><button key={cat.id} type="button" role="tab" aria-selected={category===cat.id}
              onClick={()=>{setCategory(cat.id);setOpenPath(null)}}
              className={"shrink-0 snap-start whitespace-nowrap rounded-xl border px-4 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] "+(category===cat.id?"border-[#1D4ED8] bg-[#1D4ED8] text-white":"border-[#CBD5E1] bg-white text-[#334155]")}>{cat.title}</button>)}
          </div>
          <h2 className="mb-2 mt-5 text-lg font-black">ثانيًا: افتح الخدمة وحدد احتياجك</h2>
          <p className="mb-4 text-sm text-[#475569]">اضغط البطاقة لعرض التفاصيل. اختر نعم لما تحتاجه، ولا لما لا تحتاجه. تقدر تعدّل إجاباتك بأي وقت.</p>
          <div className="space-y-3">
            {CATEGORIES.find(x=>x.id===category)?.paths.map(path=>{
              const isOpen=openPath===path.id;
              const count=path.choices.filter((_,i)=>answers[path.id]?.[i]==="yes").length;
              return <article key={path.id} className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white">
                <button type="button" aria-expanded={isOpen} aria-controls={"needs-"+path.id}
                  onClick={()=>setOpenPath(v=>v===path.id?null:path.id)}
                  className="flex min-h-20 w-full items-center justify-between gap-3 p-4 text-right focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#1D4ED8]">
                  <span><span className="block text-base font-black">{path.title}</span>
                    <span className="mt-1 block text-xs font-medium text-[#475569]">{count>0?"تم تحديد "+count+" احتياج":"اضغط لعرض مكونات الخدمة"}</span></span>
                  <span className="shrink-0 rounded-full bg-[#EFF6FF] p-2 text-[#1D4ED8]">{isOpen?<ChevronUp size={20}/>:<ChevronDown size={20}/>}</span>
                </button>
                {isOpen && <div id={"needs-"+path.id} className="border-t border-[#CBD5E1] bg-[#F8FAFC] p-3 sm:p-4">
                  <p className="mb-3 text-xs font-semibold leading-5 text-[#475569]">حدد احتياجاتك أدناه. اختيار «نعم» يعني رغبتك بمناقشة الخدمة، وليس التزامًا ماليًا أو تضمينًا تلقائيًا في الباقة.</p>
                  <div className="space-y-2">{path.choices.map((need,i)=>{
                    const val=answers[path.id]?.[i];
                    return <div key={need} className="flex min-h-14 items-center justify-between gap-2 rounded-xl border border-[#CBD5E1] bg-white p-2.5 sm:p-3">
                      <span className="min-w-0 flex-1 text-[13px] font-bold leading-5 sm:text-sm">{need}</span>
                      <div className="flex shrink-0 gap-1" role="group" aria-label={need}>
                        {(["yes","no"] as const).map(v=><button key={v} type="button" aria-pressed={val===v} onClick={()=>setAnswer(path.id,i,v)}
                          className={"min-h-11 min-w-12 rounded-lg border px-2 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] "+(val===v?(v==="yes"?"border-[#166534] bg-[#166534] text-white":"border-[#334155] bg-[#334155] text-white"):"border-[#CBD5E1] bg-white text-[#334155]")}>{v==="yes"?"نعم":"لا"}</button>)}
                      </div>
                    </div>;
                  })}</div>
                </div>}
              </article>;
            })}
          </div>
        </section>
        <div className="sticky bottom-3 z-20 mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#CBD5E1] bg-white/95 p-3 shadow-xl backdrop-blur sm:static sm:mt-6">
          <div className="text-sm font-bold">{selected.length} مسارات · {yesCount} احتياجات</div>
          <button type="button" disabled={selected.length===0} onClick={()=>{setPage(2);window.scrollTo({top:0,behavior:"smooth"})}}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 font-black text-white disabled:cursor-not-allowed disabled:bg-[#CBD5E1] disabled:text-[#475569]">مراجعة الطلب <ArrowLeft size={17}/></button>
        </div>
      </>:<>
        <section className="space-y-4" aria-label="مراجعة الطلب والتواصل">
          <div className="rounded-2xl border border-[#CBD5E1] bg-white p-4 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-2"><h2 className="text-xl font-black">ملخص طلباتك</h2>
              <button type="button" onClick={()=>setPage(1)} className="rounded-xl border border-[#CBD5E1] px-3 py-2 text-sm font-bold">تعديل اختياراتي</button></div>
            {selected.map((path,i)=><article key={path.id} className="mb-3 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-3">
              <div className="font-black">{i+1}. {path.title}</div>
              <ul className="mt-2 list-inside list-disc text-sm leading-7 text-[#334155]">{path.needs.map(x=><li key={x}>{x}</li>)}</ul>
              <button type="button" onClick={()=>openWhatsApp([path])} className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#1D4ED8] bg-white px-3 text-sm font-bold text-[#1D4ED8]"><ExternalLink size={16}/> إرسال هذا الطلب عبر واتساب</button>
            </article>)}
          </div>
          <div className="rounded-2xl border border-[#CBD5E1] bg-white p-4 sm:p-6">
            <h2 className="mb-3 text-xl font-black">كيف نتواصل معك؟</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-bold">الاسم <span className="text-red-700">*</span><input value={name} onChange={e=>setName(e.target.value)} autoComplete="name" className="mt-2 w-full rounded-xl border border-[#94A3B8] bg-white p-3 text-base text-[#0F172A] focus:outline-2 focus:outline-[#1D4ED8]" placeholder="الاسم الكريم"/></label>
              <label className="text-sm font-bold">الجوال <span className="text-red-700">*</span><input dir="ltr" type="tel" inputMode="tel" value={phone} onChange={e=>setPhone(e.target.value)} autoComplete="tel" className="mt-2 w-full rounded-xl border border-[#94A3B8] bg-white p-3 text-base text-[#0F172A] focus:outline-2 focus:outline-[#1D4ED8]" placeholder="05xxxxxxxx أو +966..."/></label>
              <label className="text-sm font-bold">اسم الشركة (اختياري)<input value={company} onChange={e=>setCompany(e.target.value)} className="mt-2 w-full rounded-xl border border-[#94A3B8] bg-white p-3 text-base text-[#0F172A] focus:outline-2 focus:outline-[#1D4ED8]"/></label>
              <label className="text-sm font-bold">البريد الإلكتروني (اختياري)<input dir="ltr" type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-[#94A3B8] bg-white p-3 text-base text-[#0F172A] focus:outline-2 focus:outline-[#1D4ED8]"/></label>
            </div>
            <label className="mt-4 block text-sm font-bold">ملاحظات إضافية (اختياري)<textarea rows={2} value={note} onChange={e=>setNote(e.target.value)} className="mt-2 w-full rounded-xl border border-[#94A3B8] bg-white p-3 text-base text-[#0F172A] focus:outline-2 focus:outline-[#1D4ED8]"/></label>
            <label className="mt-4 flex items-start gap-2 text-sm leading-6"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} className="mt-1 h-5 w-5 accent-[#1D4ED8]"/><span>أوافق على استخدام بياناتي لغرض مراجعة طلبي والتواصل معي. <a href="/privacy" target="_blank" rel="noopener noreferrer" className="font-bold text-[#1D4ED8] underline">سياسة الخصوصية</a></span></label>
            {!phoneValid&&phone.length>0&&<p className="mt-2 text-sm font-bold text-red-700">تأكد من إدخال رقم جوال صحيح.</p>}
            {!emailValid&&<p className="mt-2 text-sm font-bold text-red-700">راجع البريد الإلكتروني.</p>}
            {response&&<p role="status" className={"mt-4 rounded-xl p-3 text-sm font-bold "+(response.ok?"bg-green-50 text-green-900":"bg-red-50 text-red-900")}>{response.message}{response.id?" — "+response.id:""}</p>}
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" disabled={!valid||sending||response?.ok===true} onClick={submit} className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">{sending?<Loader2 className="animate-spin" size={18}/>:<Send size={18}/>} {sending?"جاري إرسال الطلب":"إرسال الطلب إلى نمو لابس"}</button>
              <button type="button" onClick={()=>openWhatsApp(selected)} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#166534] bg-white px-4 font-bold text-[#166534]"><Phone size={18}/> إرسال الجميع عبر واتساب</button>
              <button type="button" onClick={()=>{setPage(1);window.scrollTo({top:0,behavior:"smooth"})}} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#CBD5E1] px-4 font-bold text-[#334155]"><ArrowRight size={18}/> السابق</button>
            </div>
            <p className="mt-3 text-xs leading-5 text-[#475569]">لن تُرسل بياناتك إلا عند الضغط على زر الإرسال. يمكنك مشاركة الطلب عبر واتساب بشكل منفصل.</p>
          </div>
        </section>
      </>}
    </main>
  </div>;
};
