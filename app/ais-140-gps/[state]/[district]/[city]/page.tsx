import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { haryanaCities, getHaryanaCity } from "@/lib/seo/haryanaCities";
import { punjabCities, getPunjabCity } from "@/lib/seo/punjabCities";

type Props = { params: Promise<{ state: string; district: string; city: string }> };
const site = "https://naviigps.com";
const all = [
  ...haryanaCities.map((city) => ({ state: "haryana", city })),
  ...punjabCities.map((city) => ({ state: "punjab", city })),
];
function resolve(state: string, district: string, city: string) {
  if (state === "haryana") return getHaryanaCity(district, city);
  if (state === "punjab") return getPunjabCity(district, city);
  return undefined;
}
export function generateStaticParams() { return all.map(({ state, city }) => ({ state, district: city.districtSlug, city: city.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state, district, city: slug } = await params;
  const item = resolve(state, district, slug);
  if (!item) return {};
  const stateName = state === "punjab" ? "Punjab" : "Haryana";
  const title = "AIS-140 VLTD Enquiry in " + item.name + ", " + item.districtName + ", " + stateName;
  const description = "AIS-140 VLTD model, vehicle-fitment and fleet deployment enquiries for " + item.name + ", " + item.districtName + " district, " + stateName + ". Confirm exact address, approval and appointment availability with NAVII GPS.";
  const url = site + "/ais-140-gps/" + state + "/" + district + "/" + slug;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630 }] } };
}
export default async function AIS140TownPage({ params }: Props) {
  const { state, district, city: slug } = await params;
  const item = resolve(state, district, slug);
  if (!item) notFound();
  const stateName = state === "punjab" ? "Punjab" : "Haryana";
  const url = site + "/ais-140-gps/" + state + "/" + district + "/" + slug;
  const faqs = [
    ["Can NAVII GPS arrange AIS-140 VLTD installation in " + item.name + "?", "Send the exact vehicle fitting address, PIN code, vehicle category and quantity. NAVII GPS will confirm whether an appointment can be arranged; this page does not guarantee local technician availability."],
    ["What should I check before buying an AIS-140 VLTD?", "Confirm the exact model's valid Type Approval Certificate and COP, vehicle category, applicable state/backend enlistment, emergency buttons and other authority-specific requirements."],
    ["Can one quotation cover a fleet?", "A fleet quotation can be assessed after the vehicle list, quantity, fitting sites, model requirements, backend needs and deployment schedule are shared."],
  ];
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": url + "#webpage", url, name: "AIS-140 VLTD Enquiry in " + item.name + ", " + stateName, description: "AIS-140 VLTD enquiry information for " + item.name, inLanguage: "en-IN" },
    { "@type": "Service", "@id": url + "#service", name: "AIS-140 VLTD enquiry – " + item.name, serviceType: "AIS-140 VLTD model suitability and installation enquiry", areaServed: { "@type": "City", name: item.name, containedInPlace: { "@type": "AdministrativeArea", name: item.districtName + ", " + stateName } }, provider: { "@type": "Organization", name: "NAVII GPS INDIA (OPC) PRIVATE LIMITED", url: site }, url },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site }, { "@type": "ListItem", position: 2, name: "AIS-140 GPS", item: site + "/ais-140-gps" }, { "@type": "ListItem", position: 3, name: stateName, item: site + "/ais-140-gps/" + state }, { "@type": "ListItem", position: 4, name: item.districtName, item: site + "/ais-140-gps/" + state + "/" + district }, { "@type": "ListItem", position: 5, name: item.name, item: url }] },
    { "@type": "FAQPage", mainEntity: faqs.map(([q,a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
  return <main className="min-h-screen bg-slate-50"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="bg-gradient-to-br from-[#041225] via-[#08224A] to-[#103B82] py-20 text-white"><div className="mx-auto max-w-7xl px-6">
      <nav className="mb-6 text-sm text-cyan-200"><Link href="/">Home</Link> / <Link href="/ais-140-gps">AIS-140 GPS</Link> / <Link href={"/ais-140-gps/" + state}>{stateName}</Link> / <Link href={"/ais-140-gps/" + state + "/" + district}>{item.districtName}</Link> / {item.name}</nav>
      <p className="font-semibold tracking-widest text-cyan-200">AIS-140 VLTD • TOWN ENQUIRY</p><h1 className="mt-5 text-4xl font-extrabold md:text-6xl">AIS-140 VLTD Enquiry in {item.name}, {item.districtName}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">Discuss approved AIS-140 VLTD model suitability, vehicle fitting and fleet rollout for vehicles based in {item.name}, {item.districtName}, {stateName}. Exact location and appointment must be confirmed before dispatch.</p>
      <div className="mt-8 flex flex-wrap gap-4"><a href="tel:+918899729705" className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-slate-950">Call +91 88997 29705</a><a href={"https://wa.me/917717394007?text=" + encodeURIComponent("AIS-140 VLTD enquiry for " + item.name + ", " + item.districtName + ", " + stateName)} className="rounded-xl border border-white/30 px-6 py-3 font-bold">WhatsApp enquiry</a></div>
    </div></section>
    <section className="mx-auto max-w-5xl px-6 py-14"><h2 className="text-3xl font-bold">AIS-140 VLTD deployment checklist for {item.name}</h2><p className="mt-4 leading-8 text-slate-600">Share exact address and PIN code, vehicle category and registration state, quantity, required model, backend/enlistment details and preferred date. The team must verify model-specific approval and practical availability for the requested site.</p><div className="mt-8 space-y-4">{faqs.map(([q,a]) => <article key={q} className="rounded-xl border border-slate-200 bg-white p-5"><h3 className="font-bold">{q}</h3><p className="mt-2 text-slate-600">{a}</p></article>)}</div><p className="mt-8 text-sm text-slate-500">Administrative reference only. No local branch or guaranteed installation coverage is implied.</p></section>
  </main>;
}
