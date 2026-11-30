import type { Metadata } from "next";
import Link from "next/link";
import { uniqueKeywords } from "@/lib/seo/trackingSolutions";
import Header from "@/components/layout/HeaderV2";
import Footer from "@/components/layout/FooterV2";

const url = "https://naviigps.com/gps-tracker/lakshadweep";
const title = "GPS Tracker in Lakshadweep | Vehicle Tracking System";
const description = "Plan GPS tracking across Lakshadweep's one district and ten inhabited islands, with island-specific registration, SIM checks and vessel handovers.";

const inhabitedIslands = [
  "Kavaratti",
  "Agatti",
  "Amini",
  "Kadmat",
  "Kiltan",
  "Chetlat",
  "Bitra",
  "Andrott",
  "Kalpeni",
  "Minicoy",
];

const faqs = [
  {
    question: "How many districts are in Lakshadweep?",
    answer: "Lakshadweep is a uni-district Union Territory, not ten separate districts. The Administration describes ten inhabited islands and ten subdivisions. Kavaratti is the principal town and administrative headquarters. Use the actual island and subdivision when recording a vehicle base.",
  },
  {
    question: "Which islands are inhabited in Lakshadweep?",
    answer: "The official Islands page lists Kavaratti, Agatti, Amini, Kadmat, Kiltan, Chetlat, Bitra, Andrott, Kalpeni and Minicoy as the ten inhabited islands. Bangaram is listed separately as uninhabited. This guide does not create separate location or service-availability claims for each island.",
  },
  {
    question: "Who handles vehicle registration on the islands?",
    answer: "The Department of Road Transport identifies the Motor Vehicle Inspector as the Licensing Authority for Lakshadweep and the Registration Authority in Kavaratti. Sub-Divisional Officers and Deputy Collectors act as ex-officio vehicle Registration Authorities for their respective islands. Confirm the current authority and registration record for the actual vehicle base.",
  },
  {
    question: "Which mobile networks should I check for a Lakshadweep fleet?",
    answer: "The UT Administration profile currently lists BSNL connectivity across the ten inhabited islands and Airtel in Kavaratti and Agatti. Treat this as a starting point, not a guarantee for a particular vehicle, SIM plan or route. Confirm current service, data availability and device compatibility on the exact island before relying on alerts.",
  },
  {
    question: "Can a vehicle tracker show a continuous road journey between islands?",
    answer: "No road route connects the separate islands. The Administration's Port, Shipping and Aviation Department manages passenger, inter-island and cargo transport. Record a vessel loading or custody handover separately from the tracker's last vehicle report. A stale location is not proof that a vehicle or consignment has arrived.",
  },
];

const handoverSteps = [
  {
    title: "Record the vehicle's actual island base",
    text: "Keep the registration island, regular parking location, vehicle type, assigned driver and dispatch owner together. Do not treat a mainland visit or a destination island as the vehicle's permanent base.",
  },
  {
    title: "Create a separate sea-transfer handover",
    text: "When a vehicle or consignment moves by vessel, record the last device timestamp, loading handover, receiving operator and expected next check. The vehicle tracker does not become a vessel-tracking system simply because the vehicle is aboard a ship.",
  },
  {
    title: "Confirm reporting after the vehicle is ashore",
    text: "Check the device power, SIM, network registration and latest timestamp at the receiving island. Compare the report with the handover record before marking a journey complete or treating an alert as current.",
  },
];

export const metadata: Metadata = {
  title,
  description,
  keywords: uniqueKeywords([
    "GPS tracker in Lakshadweep",
    "vehicle tracking system Lakshadweep",
    "GPS tracker Kavaratti",
    "GPS tracker Agatti",
    "GPS tracking Minicoy",
    "GPS tracking Andrott",
    "GPS tracker island fleet",
    "commercial vehicle GPS Lakshadweep",
    "fleet management Lakshadweep",
    "vehicle registration Lakshadweep",
  ]),
  alternates: { canonical: url },
  openGraph: {
    title: "GPS Tracker in Lakshadweep | NAVII GPS",
    description,
    url,
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "NAVII GPS island fleet planning in Lakshadweep" }],
  },
  twitter: { card: "summary_large_image", title: "GPS Tracker in Lakshadweep | NAVII GPS", description, images: ["/og-image.jpg"] },
};

export default function LakshadweepGpsPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": url, url, name: title, description, inLanguage: "en-IN" },
      {
        "@type": "Service",
        name: "Vehicle GPS Tracking and Fleet Management in Lakshadweep",
        serviceType: "Vehicle GPS Tracking and Fleet Management",
        provider: { "@id": "https://naviigps.com/#organization" },
        areaServed: { "@type": "AdministrativeArea", name: "Lakshadweep" },
        url,
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://naviigps.com" },
          { "@type": "ListItem", position: 2, name: "GPS Tracker India", item: "https://naviigps.com/gps-tracker-india" },
          { "@type": "ListItem", position: 3, name: "Lakshadweep", item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <section className="bg-gradient-to-br from-[#041225] via-[#08224A] to-[#103B82] py-20 text-white md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <span className="inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-100">ISLAND FLEETS · UNION TERRITORY</span>
            <h1 className="mt-7 max-w-5xl text-4xl font-extrabold leading-tight md:text-6xl">GPS Tracker in Lakshadweep for Cars and Island-Based Fleets</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-200">Plan vehicle tracking around the actual island base, local registration authority and the point where a road journey changes to a vessel transfer. Confirm device and SIM behaviour for each operating location.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="rounded-xl bg-cyan-500 px-7 py-4 font-semibold text-slate-950">Discuss Your Fleet</Link>
              <Link href="/gps-tracker-india" className="rounded-xl border border-white/30 px-7 py-4 font-semibold text-white">View India Coverage</Link>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">Ten inhabited islands, one district</h2>
            <p className="mt-5 max-w-4xl text-base leading-8 text-slate-600">The Lakshadweep Administration describes the territory as one district with ten inhabited islands. Kavaratti is the principal town and headquarters. Keep the island name attached to each vehicle record rather than creating a separate district assumption. See the official <a className="font-semibold text-blue-700 underline" href="https://lakshadweep.gov.in/islands/" target="_blank" rel="noreferrer">island directory</a> and <a className="font-semibold text-blue-700 underline" href="https://lakshadweep.gov.in/about-lakshadweep/administrative-setup/" target="_blank" rel="noreferrer">administrative setup</a>.</p>
            <ul className="mt-9 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {inhabitedIslands.map((island, index) => (
                <li key={island} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-800">{index + 1}</span>
                  <span className="font-semibold text-slate-900">{island}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">Vehicle registration authority varies by island</h2>
            <p className="mt-5 max-w-4xl leading-8 text-slate-600">The Department of Road Transport names the Motor Vehicle Inspector as the Licensing Authority for the UT and the Registration Authority in Kavaratti. Sub-Divisional Officers and Deputy Collectors act as ex-officio Registration Authorities for vehicles on their respective islands. Check the current record with the authority responsible for the vehicle&apos;s actual base.</p>
            <div className="mt-9 grid gap-6 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-white p-7">
                <p className="text-sm font-bold tracking-wide text-cyan-700">KAVARATTI</p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">Motor Vehicle Inspector</h3>
                <p className="mt-4 leading-7 text-slate-700">The official department profile identifies the Motor Vehicle Inspector as the vehicle Registration Authority in Kavaratti. Keep the registration reference and vehicle&apos;s regular base together in the fleet record.</p>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-7">
                <p className="text-sm font-bold tracking-wide text-cyan-700">OTHER ISLAND BASES</p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">SDO or Deputy Collector</h3>
                <p className="mt-4 leading-7 text-slate-700">The Road Transport Department describes Sub-Divisional Officers and Deputy Collectors as ex-officio Registration Authorities for their respective islands. Confirm the correct office for the vehicle&apos;s registration island before finalising records.</p>
              </article>
            </div>
            <p className="mt-6 leading-8 text-slate-600">The Administration describes ten subdivisions, with eight Sub-Divisional Officers and two Deputy Collectors posted across inhabited islands. Bangaram is attached to the Agatti subdivision and is not one of the ten inhabited islands. Read the <a className="font-semibold text-blue-700 underline" href="https://lakshadweep.gov.in/department-of-road-transport/" target="_blank" rel="noreferrer">Road Transport Department profile</a> and <a className="font-semibold text-blue-700 underline" href="https://lakshadweep.gov.in/about-lakshadweep/administrative-setup/" target="_blank" rel="noreferrer">Administration&apos;s subdivision details</a>.</p>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">Separate road movement from a vessel handover</h2>
            <p className="mt-5 max-w-4xl leading-8 text-slate-600">The UT&apos;s Port, Shipping and Aviation Department manages passenger, inter-island and cargo transport. For a vehicle or consignment moved by sea, keep the last tracker report separate from the loading and receiving records. A vehicle GPS tracker is not a vessel-tracking service. Review the official <a className="font-semibold text-blue-700 underline" href="https://lakshadweep.gov.in/departments/port-shipping-aviation/" target="_blank" rel="noreferrer">Port, Shipping and Aviation Department profile</a> for the transport context.</p>
            <div className="mt-9 grid gap-6 lg:grid-cols-3">
              {handoverSteps.map(({ title, text }, index) => (
                <article key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-sm font-bold tracking-wide text-cyan-700">STEP {index + 1}</p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{title}</h3>
                  <p className="mt-4 leading-7 text-slate-700">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">Check the SIM and reporting path for each island base</h2>
            <p className="mt-5 max-w-4xl leading-8 text-slate-600">The UT Administration profile currently lists BSNL connectivity across all ten inhabited islands and Airtel in Kavaratti and Agatti. This is not a guarantee for an individual vehicle, route, SIM plan or alert. Reconfirm current network availability and data service on the exact island, then test the selected tracker before relying on location updates. See the <a className="font-semibold text-blue-700 underline" href="https://lakshadweep.gov.in/" target="_blank" rel="noreferrer">Lakshadweep Administration profile</a>.</p>
            <div className="mt-8 rounded-2xl border border-cyan-100 bg-cyan-50 p-6">
              <h3 className="text-xl font-bold text-slate-900">Before a multi-island rollout</h3>
              <p className="mt-3 leading-7 text-slate-700">Share the vehicle list, registration island, normal parking base, planned road movements, vessel-transfer points, current SIM carrier, existing tracker and the people responsible for each handover. Ask for hardware, platform, SIM, fitting, travel and renewal charges to be confirmed separately for the actual deployment.</p>
            </div>
          </div>
        </section>

        <section className="bg-white py-16 md:py-20">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">Lakshadweep GPS tracking FAQs</h2>
            <div className="mt-8 space-y-4">
              {faqs.map(({ question, answer }) => (
                <details key={question} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <summary className="cursor-pointer text-lg font-bold text-slate-900">{question}</summary>
                  <p className="mt-4 leading-7 text-slate-700">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#06142E] py-14 text-white">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-2xl font-bold">Related fleet planning</h2>
            <nav aria-label="Related fleet planning" className="mt-5 flex flex-wrap gap-5">
              <Link className="font-semibold text-cyan-200 underline underline-offset-4" href="/gps-tracker/andaman-and-nicobar-islands">Related Andaman and Nicobar guide</Link>
              <Link className="font-semibold text-cyan-200 underline underline-offset-4" href="/gps-tracker-india">View India Coverage</Link>
              <Link className="font-semibold text-cyan-200 underline underline-offset-4" href="/contact">Discuss Your Fleet</Link>
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
