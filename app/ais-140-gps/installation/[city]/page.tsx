import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin, Wrench } from "lucide-react";
import Header from "@/components/layout/HeaderV2";
import Footer from "@/components/layout/FooterV2";

const locations = {
  chandigarh: { name: "Chandigarh", region: "Chandigarh", areas: ["Sector 17", "Sector 22", "Sector 34", "Industrial Area", "Manimajra"] },
  panchkula: { name: "Panchkula", region: "Haryana", areas: ["Sector 5", "Sector 8", "Sector 12", "Industrial Area Phase I", "Industrial Area Phase II"] },
  "dera-bassi": { name: "Dera Bassi", region: "Punjab", areas: ["Barwala Road", "GBP Business Square", "Dera Bassi industrial area", "Lalru", "Handesra"] },
  zirakpur: { name: "Zirakpur", region: "Punjab", areas: ["VIP Road", "Dhakoli", "Baltana", "Airport Road", "Patiala Road"] },
} as const;
type CitySlug = keyof typeof locations;
const site = "https://naviigps.com";
const getCity = (slug: string) => Object.prototype.hasOwnProperty.call(locations, slug) ? locations[slug as CitySlug] : null;

export function generateStaticParams() {
  return Object.keys(locations).map((city) => ({ city }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const place = getCity(city);
  if (!place) return {};
  const title = \`AIS-140 VLTD Installation in \${place.name} | NAVII GPS\`;
  const description = \`AIS-140 VLTD GPS device supply, vehicle installation, configuration and tracking activation services in \${place.name}. Contact NAVII GPS for individual vehicle and fleet installation enquiries.\`;
  const url = \`\${site}/ais-140-gps/installation/\${city}\`;
  return {
    title, description,
    keywords: [\`AIS-140 VLTD installation \${place.name}\`, \`AIS-140 GPS device \${place.name}\`, \`VLTD installation service \${place.name}\`, \`AIS-140 GPS tracker \${place.name}\`, \`vehicle tracking device installation \${place.name}\`],
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: \`NAVII GPS AIS-140 VLTD installation in \${place.name}\` }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  };
}

export default async function AIS140InstallationPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const place = getCity(city);
  if (!place) notFound();
  const url = \`\${site}/ais-140-gps/installation/\${city}\`;
  const title = \`AIS-140 VLTD Installation in \${place.name} | NAVII GPS\`;
  const description = \`AIS-140 VLTD device supply, vehicle installation, configuration and tracking activation service enquiries in \${place.name}.\`;
  const faqs = [
    { question: \`Does NAVII GPS provide AIS-140 VLTD installation in \${place.name}?\`, answer: \`NAVII GPS accepts AIS-140 VLTD supply and installation enquiries for \${place.name}. Share your vehicle count, vehicle type and exact fitting address so the team can arrange an appointment.\` },
    { question: "Can you install devices in multiple vehicles?", answer: "Yes. Individual vehicle and multi-vehicle fleet installation enquiries are supported. Share the fleet size, vehicle models, site address and preferred schedule." },
    { question: "What is included in the installation?", answer: "The team can discuss compatible hardware, physical fitting, wiring and power checks, connectivity setup where applicable, platform configuration and a tracking test. The final scope is confirmed in the quotation." },
    { question: "Is every GPS tracker an approved AIS-140 VLTD?", answer: "No. Device approval, vehicle category, applicable authority requirements, backend connectivity and required accessories must be checked for the specific deployment." },
  ];
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": \`\${url}#webpage\`, url, name: title, description, inLanguage: "en-IN", isPartOf: { "@id": \`\${site}/#website\` } },
    { "@type": "Service", "@id": \`\${url}#service\`, name: \`AIS-140 VLTD supply and installation in \${place.name}\`, serviceType: "AIS-140 VLTD device supply, vehicle installation and tracking configuration", description, areaServed: { "@type": "City", name: place.name, containedInPlace: { "@type": "AdministrativeArea", name: place.region } }, provider: { "@type": "Organization", "@id": \`\${site}/#organization\`, name: "NAVII GPS INDIA (OPC) PRIVATE LIMITED", url: site }, url },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: \`\${site}/\` }, { "@type": "ListItem", position: 2, name: "AIS-140 GPS", item: \`\${site}/ais-140-gps\` }, { "@type": "ListItem", position: 3, name: \`Installation in \${place.name}\`, item: url }] },
    { "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
  ] };

  return <>
    <Header />
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="bg-gradient-to-br from-[#041225] via-[#08224A] to-[#103B82] py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap gap-3 text-sm text-cyan-200"><Link href="/">Home</Link><span>/</span><Link href="/ais-140-gps">AIS-140 GPS</Link><span>/ Installation in {place.name}</span></nav>
          <span className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold tracking-wider text-cyan-100">AIS-140 VLTD SUPPLY & INSTALLATION</span>
          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">AIS-140 VLTD Installation in {place.name}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">NAVII GPS provides AIS-140 VLTD device supply and vehicle installation services in {place.name}. Get support for device fitting, configuration and tracking activation for individual vehicles and fleet deployments.</p>
          <div className="mt-9 flex flex-wrap gap-4"><Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-7 py-4 font-semibold text-slate-950 hover:bg-cyan-400">Request Installation <ArrowRight size={18} /></Link><a href={\`https://wa.me/917717394007?text=I%20need%20AIS-140%20VLTD%20installation%20in%20\${encodeURIComponent(place.name)}\`} className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-7 py-4 font-semibold text-white hover:bg-white/10">WhatsApp NAVII GPS</a></div>
          <p className="mt-5 text-sm text-slate-300">Installation is scheduled by appointment after vehicle, site and device requirements are confirmed.</p>
        </div>
      </section>
      <section className="bg-white py-16 md:py-20"><div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div><h2 className="text-3xl font-bold text-slate-900">AIS-140 VLTD fitting and setup for {place.name} vehicles</h2><p className="mt-5 leading-8 text-slate-600">Arrange installation for vehicles operating around {place.areas.join(", ")} and nearby routes. Tell us where the vehicles are based, how many units need fitting and whether the work is for one vehicle or a fleet rollout.</p>
          <h3 className="mt-8 text-xl font-bold text-slate-900">Installation service scope</h3><ul className="mt-5 space-y-4">{["Device and vehicle compatibility review before fitting", "AIS-140 VLTD device supply and physical installation", "Power, wiring and device communication checks", "SIM or connectivity configuration where applicable", "Vehicle and tracking-platform configuration as supported", "Live location and device reporting test after installation"].map((item) => <li key={item} className="flex gap-3 leading-7 text-slate-700"><CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={20} />{item}</li>)}</ul>
          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6"><h3 className="text-xl font-bold text-slate-900">Local installation enquiries</h3><p className="mt-3 leading-7 text-slate-600">We accept installation enquiries for {place.name} and surrounding Tricity routes. Share the exact fitting location to schedule the service.</p></div>
        </div>
        <aside className="h-fit rounded-3xl bg-[#06142E] p-8 text-white"><MapPin className="text-cyan-300" size={34} /><h2 className="mt-5 text-2xl font-bold">Book AIS-140 installation in {place.name}</h2><p className="mt-4 leading-7 text-slate-300">Send vehicle details and installation address. NAVII GPS will confirm device suitability, appointment, service scope and quotation before work begins.</p><div className="mt-7 space-y-4 text-sm text-slate-200"><p><strong>Office:</strong><br />SCO 46, 2nd Floor, GBP Business Square, Barwala Road, Dera Bassi, Punjab 140507</p><p><strong>Call:</strong> <a className="text-cyan-200 underline" href="tel:+918899729705">+91 88997 29705</a></p><p><strong>WhatsApp:</strong> <a className="text-cyan-200 underline" href="https://wa.me/917717394007">+91 77173 94007</a></p></div><Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950">Contact the team <ArrowRight size={17} /></Link></aside>
      </div></section>
      <section className="bg-slate-50 py-16 md:py-20"><div className="mx-auto max-w-7xl px-6"><h2 className="text-3xl font-bold text-slate-900">How AIS-140 VLTD installation is arranged</h2><div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[["01","Share vehicle details","Provide vehicle type, count and exact fitting address."],["02","Confirm device suitability","Check AIS-140 approval, vehicle category, backend and accessory requirements."],["03","Schedule installation","Agree service scope, quotation, location and appointment."],["04","Test tracking","Check device communication and platform visibility after fitting."]].map(([number, heading, text]) => <article key={number} className="rounded-2xl border border-slate-200 bg-white p-6"><span className="text-sm font-bold text-cyan-700">{number}</span><h3 className="mt-3 text-xl font-bold text-slate-900">{heading}</h3><p className="mt-3 leading-7 text-slate-600">{text}</p></article>)}</div><p className="mt-8 text-sm leading-6 text-slate-500">AIS-140 approval and compliance depend on the specific device, vehicle category and applicable authority requirements. Confirm certificates, backend connectivity, mandated accessories and activation conditions before ordering. Not every GPS tracker is an approved AIS-140 VLTD.</p></div></section>
      <section className="bg-white py-16 md:py-20"><div className="mx-auto max-w-5xl px-6"><h2 className="text-3xl font-bold text-slate-900">AIS-140 VLTD installation FAQs – {place.name}</h2><div className="mt-8 space-y-5">{faqs.map((faq) => <article key={faq.question} className="rounded-2xl border border-slate-200 p-6"><h3 className="text-lg font-bold text-slate-900">{faq.question}</h3><p className="mt-3 leading-7 text-slate-600">{faq.answer}</p></article>)}</div></div></section>
      <section className="bg-[#06142E] py-14 text-white"><div className="mx-auto max-w-7xl px-6"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-center"><div><Wrench className="text-cyan-300" size={30} /><h2 className="mt-4 text-2xl font-bold">AIS-140 VLTD installation across Tricity</h2><p className="mt-2 text-slate-300">Explore service information for nearby locations.</p></div><div className="flex flex-wrap gap-4">{Object.entries(locations).filter(([slug]) => slug !== city).map(([slug, item]) => <Link key={slug} href={\`/ais-140-gps/installation/\${slug}\`} className="text-cyan-200 underline underline-offset-4">{item.name}</Link>)}</div></div><Link href="/ais-140-gps" className="mt-8 inline-block text-cyan-200 underline">AIS-140 GPS tracking solutions</Link></div></section>
    </main><Footer />
  </>;
}
