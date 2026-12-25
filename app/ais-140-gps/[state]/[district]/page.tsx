import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { haryanaDistricts, getHaryanaDistrict } from "@/lib/seo/haryanaDistricts";
import { punjabDistricts, getPunjabDistrict } from "@/lib/seo/punjabDistricts";
import { haryanaCities } from "@/lib/seo/haryanaCities";
import { punjabCities } from "@/lib/seo/punjabCities";

type Props = { params: Promise<{ state: string; district: string }> };
const site = "https://naviigps.com";
const all = [
  ...haryanaDistricts.map((district) => ({ state: "haryana", district })),
  ...punjabDistricts.map((district) => ({ state: "punjab", district })),
];
function resolve(state: string, slug: string) {
  if (state === "haryana") return getHaryanaDistrict(slug);
  if (state === "punjab") return getPunjabDistrict(slug);
  return undefined;
}
export function generateStaticParams() { return all.map(({ state, district }) => ({ state, district: district.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state, district: slug } = await params;
  const d = resolve(state, slug);
  if (!d) return {};
  const stateName = state === "punjab" ? "Punjab" : "Haryana";
  const title = "AIS-140 VLTD Enquiry in " + d.name + " District";
  const description = "AIS-140 VLTD device and installation enquiries for " + d.name + " district, " + stateName + ". Confirm exact fitting address, approved model, vehicle category and appointment with NAVII GPS.";
  const url = site + "/ais-140-gps/" + state + "/" + slug;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630 }] } };
}
export default async function AIS140DistrictPage({ params }: Props) {
  const { state, district: slug } = await params;
  const d = resolve(state, slug);
  if (!d) notFound();
  const stateName = state === "punjab" ? "Punjab" : "Haryana";
  const towns = state === "punjab" ? punjabCities.filter((c) => c.districtSlug === slug) : haryanaCities.filter((c) => c.districtSlug === slug);
  const url = site + "/ais-140-gps/" + state + "/" + slug;
  const faqs = [
    ["Can I enquire about AIS-140 VLTD fitting anywhere in " + d.name + " district?", "Share the exact village or town, PIN code, vehicle count and fitting address. NAVII GPS will confirm whether a visit can be arranged; this page is not a guarantee of technician coverage."],
    ["What details are needed for an AIS-140 quote?", "Share vehicle category and registration state, number of vehicles, required device model, approval documents if available, backend/enlistment requirement, site address and preferred schedule."],
    ["Does listing a town mean the device is approved for every vehicle?", "No. Model-specific Type Approval, COP, vehicle category, state/backend enlistment and authority conditions must be checked separately."],
  ];
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": url + "#webpage", url, name: "AIS-140 VLTD enquiry – " + d.name + ", " + stateName, description: "District location information for AIS-140 VLTD enquiries.", inLanguage: "en-IN" },
    { "@type": "Service", "@id": url + "#service", name: "AIS-140 VLTD device and installation enquiry – " + d.name, serviceType: "AIS-140 VLTD device suitability, supply and installation enquiry", areaServed: { "@type": "AdministrativeArea", name: d.name + " district, " + stateName }, provider: { "@type": "Organization", name: "NAVII GPS INDIA (OPC) PRIVATE LIMITED", url: site }, url },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site }, { "@type": "ListItem", position: 2, name: "AIS-140 GPS", item: site + "/ais-140-gps" }, { "@type": "ListItem", position: 3, name: stateName, item: site + "/ais-140-gps/" + state }, { "@type": "ListItem", position: 4, name: d.name, item: url }] },
    { "@type": "FAQPage", mainEntity: faqs.map(([q,a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
  return <main className="min-h-screen bg-slate-50"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="bg-gradient-to-br from-[#041225] via-[#08224A] to-[#103B82] py-20 text-white"><div className="mx-auto max-w-7xl px-6">
      <nav className="mb-6 text-sm text-cyan-200"><Link href="/">Home</Link> / <Link href="/ais-140-gps">AIS-140 GPS</Link> / <Link href={"/ais-140-gps/" + state}>{stateName}</Link> / {d.name}</nav>
      <p className="font-semibold tracking-widest text-cyan-200">AIS-140 VLTD • DISTRICT ENQUIRY</p><h1 className="mt-5 text-4xl font-extrabold md:text-6xl">AIS-140 VLTD Enquiry in {d.name} District</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">AIS-140 VLTD device suitability, supply, vehicle fitting and fleet rollout enquiries for {d.name}, {stateName}. Share the exact location for an availability check.</p>
      <div className="mt-8 flex flex-wrap gap-4"><a href="tel:+918899729705" className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-slate-950">Call +91 88997 29705</a><a href={"https://wa.me/917717394007?text=" + encodeURIComponent("AIS-140 VLTD enquiry for " + d.name + ", " + stateName)} className="rounded-xl border border-white/30 px-6 py-3 font-bold">WhatsApp enquiry</a></div>
    </div></section>
    <section className="mx-auto max-w-7xl px-6 py-14"><h2 className="text-3xl font-bold text-slate-900">Towns and local centres in {d.name}</h2><p className="mt-3 max-w-3xl leading-7 text-slate-600">These are administrative and market references for enquiry routing, not confirmation of a local branch, technician or fixed appointment.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{towns.map((town) => <Link key={town.slug} href={"/ais-140-gps/" + state + "/" + slug + "/" + town.slug} className="rounded-xl border border-slate-200 bg-white p-5 hover:border-cyan-500"><span className="font-semibold text-slate-900">{town.name}</span><span className="mt-2 block text-sm text-blue-700">AIS-140 enquiry details →</span></Link>)}</div>
    </section>
    <section className="mx-auto max-w-5xl px-6 pb-16"><h2 className="text-2xl font-bold">District deployment checks</h2><ul className="mt-5 list-disc space-y-2 pl-6 leading-7 text-slate-700"><li>Confirm exact village or town, PIN code and fitting site.</li><li>Check valid Type Approval and COP for the intended vehicle category.</li><li>Confirm state/backend enlistment and required emergency accessories.</li><li>Obtain a written quotation and appointment confirmation before dispatch.</li></ul><h2 className="mt-10 text-2xl font-bold">FAQs – {d.name}</h2><div className="mt-5 space-y-4">{faqs.map(([q,a]) => <article key={q} className="rounded-xl bg-white p-5"><h3 className="font-bold">{q}</h3><p className="mt-2 text-slate-600">{a}</p></article>)}</div><p className="mt-8 text-sm text-slate-500">Check administrative names against the <a href="https://lgdirectory.gov.in/" className="underline" target="_blank" rel="noreferrer">Government of India Local Government Directory</a>.</p></section>
  </main>;
}
