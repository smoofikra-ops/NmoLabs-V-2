// Adds site-wide entity data (from verified repo facts) to seo/routes.json.
// Run after `npm run seo:extract`:  node seo/enrich.mjs
// Facts source: src/data/company.ts, src/data/founder.ts, src/components/Footer.tsx, src/components/FAQ.tsx
import fs from "node:fs";
const f = "seo/routes.json";
const cfg = JSON.parse(fs.readFileSync(f, "utf8"));
const site = "https://www.nmolabs.com";
const ORG = `${site}/#organization`;

cfg.lang = "ar"; cfg.dir = "rtl"; cfg.locale = "ar_SA"; cfg.siteName = "NMOLABS | نمو لابز";
cfg.ogImage = `${site}/logo-web.jpg`;
cfg.sitemap = false;                 // the site keeps its own sitemap index (public/sitemap*.xml)
cfg.disallow = ["/admin"];
cfg.fallbackStyle = "max-width:1100px;margin:0 auto;padding:24px;line-height:1.9;color:#e5e7eb";
cfg.jsonLdGlobal = [
  {
    "@context": "https://schema.org", "@type": "Organization", "@id": ORG,
    name: "NMOLABS", alternateName: ["نمو لابز", "NmoLabs"], legalName: "NmoLabs للتقنية والتسويق",
    url: `${site}/`, logo: `${site}/logo.png`,
    description: "NmoLabs شركة تقنية وتطوير رقمي تجمع بين بناء المواقع والمتاجر والأنظمة والمنتجات الذكية، وبين فهم التسويق وتجربة المستخدم والعمليات، لتقديم حلول تخدم أهداف المشروع وتستطيع النمو معه.",
    email: "info@nmolabs.com", telephone: "+966500804990",
    address: { "@type": "PostalAddress", addressLocality: "الرياض", addressRegion: "منطقة الرياض", addressCountry: "SA" },
    areaServed: { "@type": "Country", name: "المملكة العربية السعودية" },
    founder: { "@type": "Person", name: "أبو بكر الشرجبي", alternateName: "Abubakr Al-Shargabi", jobTitle: "المؤسس والرئيس التنفيذي", url: `${site}/founder` },
    contactPoint: { "@type": "ContactPoint", telephone: "+966500804990", email: "info@nmolabs.com", contactType: "customer service", areaServed: "SA", availableLanguage: ["ar", "en"] },
    sameAs: ["https://www.instagram.com/nmolabs", "https://x.com/NmoLabs", "https://linkedin.com/in/nmolabs", "https://www.snapchat.com/add/nmolabs"],
    knowsAbout: ["تطوير المواقع", "المتاجر الإلكترونية", "سلة", "زد", "أنظمة ERP", "أنظمة CRM", "الذكاء الاصطناعي للأعمال", "تحسين محركات البحث", "إدارة الحملات الإعلانية"],
  },
  { "@context": "https://schema.org", "@type": "WebSite", "@id": `${site}/#website`, url: `${site}/`, name: "نمو لابز NMOLABS", inLanguage: "ar", publisher: { "@id": ORG } },
];

// FAQ (all Q&A are on /faq in an accordion; mirrored exactly from src/components/FAQ.tsx)
const faqSrc = fs.readFileSync("src/components/FAQ.tsx", "utf8");
const faqs = [...faqSrc.matchAll(/qAr:\s*'([^']+)'[\s\S]*?aAr:\s*'([^']+)'/g)].map((m) => ({ q: m[1], a: m[2] }));

const label = (r) => r.title.split("|")[0].trim();
for (const r of cfg.routes) {
  const segs = r.path.split("/").filter(Boolean);
  const ld = [];
  if (segs.length) {
    const items = [{ name: "الرئيسية", item: `${site}/` }];
    if (segs.length > 1) { const parent = cfg.routes.find((x) => x.path === "/" + segs[0]); if (parent) items.push({ name: label(parent), item: `${site}/${segs[0]}` }); }
    items.push({ name: label(r), item: `${site}${r.path}` });
    ld.push({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((x, i) => ({ "@type": "ListItem", position: i + 1, ...x })) });
  }
  if (segs[0] === "services" && segs.length === 2) ld.push({ "@context": "https://schema.org", "@type": "Service", name: label(r), description: r.description, url: `${site}${r.path}`, provider: { "@id": ORG }, areaServed: { "@type": "Country", name: "المملكة العربية السعودية" } });
  if (r.path === "/faq" && faqs.length) {
    ld.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) });
    // Make sure every answer is present in the static copy (the accordion shows them on click).
    const missing = faqs.filter((x) => !r.html.includes(x.a.slice(0, 30)));
    if (missing.length) r.html += `<section><h2>الأسئلة والأجوبة</h2>${faqs.map((x) => `<h3>${x.q}</h3><p>${x.a}</p>`).join("")}</section>`;
  }
  r.jsonLd = ld;
  if (r.path.startsWith("/admin")) r.noindex = true;
}

cfg.llms = `# نمو لابز NMOLABS

> NmoLabs شركة تقنية وتطوير رقمي في الرياض، المملكة العربية السعودية. تبني المواقع والمتاجر الإلكترونية (سلة، زد، شوبيفاي) والأنظمة المخصصة (ERP/CRM) والمنتجات الذكية المعتمدة على الذكاء الاصطناعي، وتدير الحملات والنمو.

- الهاتف/واتساب: +966500804990
- البريد: info@nmolabs.com
- المؤسس: أبو بكر الشرجبي (المؤسس والرئيس التنفيذي)

## الصفحات الرئيسية
${cfg.routes.filter((r) => r.path.split("/").filter(Boolean).length <= 1 && !["/privacy", "/terms", "/cookies", "/disclaimer"].includes(r.path)).map((r) => `- [${label(r)}](${site}${r.path === "/" ? "/" : r.path}): ${r.description}`).join("\n")}

## الخدمات
${cfg.routes.filter((r) => r.path.startsWith("/services/")).map((r) => `- [${label(r)}](${site}${r.path}): ${r.description}`).join("\n")}

## المنتجات
${cfg.routes.filter((r) => r.path.startsWith("/products/")).map((r) => `- [${label(r)}](${site}${r.path}): ${r.description}`).join("\n")}

## أعمال مختارة
${cfg.routes.filter((r) => r.path.startsWith("/work/")).map((r) => `- [${label(r)}](${site}${r.path})`).join("\n")}
`;
fs.writeFileSync(f, JSON.stringify(cfg, null, 2) + "\n");
console.log(`[enrich] ${cfg.routes.length} routes, ${faqs.length} FAQs`);
