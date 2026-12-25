import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { haryanaDistricts } from "@/lib/seo/haryanaDistricts";
import { punjabDistricts } from "@/lib/seo/punjabDistricts";

const data = {
  punjab: { name: "Punjab", districts: punjabDistricts },
  haryana: { name: "Haryana", districts: haryanaDistricts },
} as const;
type StateSlug = keyof typeof data;
const site = "https://naviigps.com";
function getState(slug: string) {
  return Object.prototype.hasOwnProperty.call(data, slug) ? data[slug as StateSlug] : undefined;
}
export function generateStaticParams() { return Object.keys(data).map((state) => ({ state })); }
export async function generateMetadata({ params }: { params: Promise<{ state: string }> }): Promise<Metadata> {
  const { state } = await params;
  const item = getState(state);
  if (!item) return {};
  const title = "AIS-140 VLTD Enquiry Locations in " + item.name;
  const description = "District-wise AIS-140 VLTD device and installation enquiry directory for " + item.name + ". Confirm model approval, vehicle category, backend requirements, exact location and appointment availability with NAVII GPS.";
  const url = site + "/ais-140-gps/" + state;
  return { title, description, alternates: { canonical: url }, openGraph: { title, description, url, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630 }] } };
}
export default async function AIS140StatePage({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const item = getState(state);
  if (!item) notFound();
  const url = site + "/ais-140-gps/" + state;
  const faqs = [
    ["Does this directory confirm installation availability in every district?", "No. It is a location directory for enquiries. Exact site feasibility, technician availability, appointment and quotation must be confirmed before booking."],
    ["Can I enquire from a village or remote location?", "Yes. Share the exact village, PIN code, vehicle count and fitting address so travel feasibility and appointment availability can be checked."],
    ["Does every GPS tracker meet AIS-140 requirements?", "No. Verify the exact model's valid Type Approval, COP, vehicle category, state/backend enlistment and applicable authority requirements."],
  ];
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": url + "#webpage", url, name: "AIS-140 VLTD location directory – " + item.name, description: "District-wise AIS-140 VLTD enquiry directory for " + item.name, inLanguage: "en-IN" },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site }, { "@type": "ListItem", position: 2, name: "AIS-140 GPS", item: site + "/ais-140-gps" }, { "@type": "ListItem", position: 3, name: item.name, item: url }] },
    { "@type": "FAQPage", mainEntity: faqs.map(([q,a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ] };
  return <main className="min-h-screen bg-slate-50">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="bg-gradient-to-br from-[#041225] via-[#08224A] to-[#103B82] py-20 text-white"><div className="mx-auto max-w-7xl px-6">
      <nav className="mb-6 text-sm text-cyan-200"><Link href="/">Home</Link> / <Link href="/ais-140-gps">AIS-140 GPS</Link> / {item.name}</nav>
      <p className="font-semibold tracking-widest text-cyan-200">AIS-140 VLTD • LOCATION DIRECTORY</p>
      <h1 className="mt-5 text-4xl font-extrabold md:text-6xl">AIS-140 VLTD Enquiry Locations in {item.name}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">District-wise directory for AIS-140 VLTD device, vehicle-fitment and fleet deployment enquiries in {item.name}. Select a district to review its towns and share the exact installation location.</p>
      <p className="mt-4 text-sm text-slate-300">Listing does not guarantee technician presence or installation availability. Suitability and appointment are confirmed for each vehicle and site.</p>
    </div></section>
    <section className="mx-auto max-w-7xl px-6 py-14"><h2 className="text-3xl font-bold text-slate-900">Districts in {item.name}</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{item.districts.map((d) => <Link key={d.slug} href={"/ais-140-gps/" + state + "/" + d.slug} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-cyan-500"><h3 className="text-xl font-bold text-slate-900">{d.name}</h3><p className="mt-2 text-sm text-slate-600">{d.cities.slice(0,4).join(" • ")}</p><span className="mt-4 inline-block font-semibold text-blue-700">District details →</span></Link>)}</div>
    </section>
    <section className="mx-auto max-w-5xl px-6 pb-16"><h2 className="text-2xl font-bold">AIS-140 VLTD FAQs – {item.name}</h2><div className="mt-5 space-y-4">{faqs.map(([q,a]) => <article key={q} className="rounded-xl bg-white p-5"><h3 className="font-bold">{q}</h3><p className="mt-2 text-slate-600">{a}</p></article>)}</div><p className="mt-8 text-sm text-slate-500">Administrative names should be checked against the <a className="underline" href="https://lgdirectory.gov.in/" target="_blank" rel="noreferrer">Government of India Local Government Directory</a>.</p></section>
  </main>;
}
