import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/FooterV2";
import { uniqueKeywords } from "@/lib/seo/trackingSolutions";

type CityGuide = {
  slug: string;
  name: string;
  region: string;
  title: string;
  description: string;
  intro: string;
  localContext: string;
  useCases: string[];
  planning: string[];
  sourceUrl: string;
  sourceLabel: string;
  nearby: { name: string; href: string }[];
};

const guides: CityGuide[] = [
  {
    slug: "chandigarh",
    name: "Chandigarh",
    region: "Chandigarh, India",
    title: "AIS-140 GPS Tracker in Chandigarh | NAVII GPS",
    description: "AIS-140 vehicle location tracking and emergency alert planning in Chandigarh for eligible public-service fleets. Discuss VLTD hardware, panic buttons, activation and fleet monitoring with NAVII GPS.",
    intro: "Plan AIS-140 vehicle location tracking and emergency-alert requirements for eligible public-service vehicles operating in Chandigarh. NAVII GPS can help discuss hardware selection, installation coordination and fleet-monitoring workflows; device approval and activation must be verified for the exact unit and authority process.",
    localContext: "Chandigarh Administration operates an official Vehicle Location Tracking and Emergency Alert portal through the State Transport Authority. Operators should confirm current device enlistment, activation and vehicle-specific requirements directly with the authority before procurement or installation.",
    useCases: ["Public-service buses and passenger fleets", "Maxi cabs and motor cabs", "Fleet operators coordinating vehicles across Chandigarh and the Tricity"],
    planning: ["Confirm whether the vehicle category and permit fall within the applicable AIS-140 requirement.", "Verify the exact VLTD model, approval documents, panic-button configuration and authority enlistment.", "Confirm activation, SIM/connectivity, backend integration and installation arrangements.", "Test location reporting and emergency-alert workflows with the relevant authority before fleet rollout."],
    sourceUrl: "https://vlts.chd.gov.in/",
    sourceLabel: "Chandigarh Administration — VLT & Emergency Alert System",
    nearby: [{ name: "Mohali", href: "/ais-140-gps/mohali" }, { name: "Dera Bassi", href: "/ais-140-gps/dera-bassi" }, { name: "Panchkula", href: "/ais-140-gps/panchkula" }],
  },
  {
    slug: "mohali",
    name: "Mohali",
    region: "S.A.S. Nagar, Punjab, India",
    title: "AIS-140 GPS Tracker in Mohali | NAVII GPS",
    description: "AIS-140 GPS tracking and panic-button deployment planning in Mohali, Punjab. Review public-transport vehicle requirements, VLTD certification, installation and fleet monitoring with NAVII GPS.",
    intro: "Discuss AIS-140 vehicle location tracking for eligible public-service and passenger fleets operating in Mohali and the wider S.A.S. Nagar area. NAVII GPS can help coordinate device evaluation, installation planning and fleet-monitoring requirements after the applicable Punjab authority process is confirmed.",
    localContext: "Mohali is part of S.A.S. Nagar district in Punjab. AIS-140 applicability, device approval, activation and any state-specific backend or registration steps should be checked with the competent Punjab transport authority for the vehicle and permit category.",
    useCases: ["Passenger and contract-carriage fleets", "School and institutional transport where the applicable rules require approved equipment", "Operators running vehicles between Mohali, Chandigarh and nearby Punjab towns"],
    planning: ["Share vehicle registration state, permit category, vehicle type and fleet count.", "Confirm the Punjab authority's current VLTD approval, activation and panic-button requirements.", "Match the approved device and communication profile to the required state backend.", "Arrange installation and verify live location and emergency-alert tests before deployment."],
    sourceUrl: "https://sasnagar.nic.in/",
    sourceLabel: "S.A.S. Nagar District Administration",
    nearby: [{ name: "Chandigarh", href: "/ais-140-gps/chandigarh" }, { name: "Dera Bassi", href: "/ais-140-gps/dera-bassi" }, { name: "Panchkula", href: "/ais-140-gps/panchkula" }],
  },
  {
    slug: "dera-bassi",
    name: "Dera Bassi",
    region: "S.A.S. Nagar, Punjab, India",
    title: "AIS-140 GPS Tracker in Dera Bassi | NAVII GPS",
    description: "AIS-140 GPS device and emergency-button deployment support in Dera Bassi, Punjab. Plan eligible fleet requirements, approved VLTD selection, fitting and tracking workflows with NAVII GPS.",
    intro: "NAVII GPS is based in Dera Bassi and can discuss AIS-140 GPS requirements with local fleet operators, transport contractors and passenger-vehicle owners. The exact vehicle eligibility, approved device, activation process and authority integration must be verified before an installation is booked.",
    localContext: "Dera Bassi is within S.A.S. Nagar district, Punjab, and connects local operators with the wider Chandigarh–Mohali transport market. The relevant Punjab transport authority's current process—not proximity to Chandigarh—determines device approval and activation requirements.",
    useCases: ["Local passenger and contract-carriage operators", "Fleet owners coordinating vehicles between Dera Bassi, Zirakpur and Chandigarh", "Institutional and staff transport operators checking applicable vehicle requirements"],
    planning: ["Confirm the vehicle's registration state, permit and applicable AIS-140 requirement.", "Verify device certification, model approval, panic-button fitment and activation with the competent authority.", "Confirm the required SIM profile, backend connection and installation location.", "Complete a location and emergency-alert test before returning the vehicle to service."],
    sourceUrl: "https://sasnagar.nic.in/",
    sourceLabel: "S.A.S. Nagar District Administration",
    nearby: [{ name: "Mohali", href: "/ais-140-gps/mohali" }, { name: "Chandigarh", href: "/ais-140-gps/chandigarh" }, { name: "Panchkula", href: "/ais-140-gps/panchkula" }],
  },

  {
    slug: "punjab",
    name: "Punjab",
    region: "Punjab, India",
    title: "AIS-140 VLTD GPS Devices in Punjab | NAVII GPS",
    description: "Looking for AIS-140 VLTD GPS devices in Punjab? NAVII GPS offers AIS-140 device enquiries, fleet tracking and installation coordination for eligible transport fleets. Confirm model approval and activation for your vehicle category.",
    intro: "NAVII GPS offers AIS-140 VLTD GPS devices are available from NAVII GPS for transport operators and eligible public-service fleets across Punjab. Contact our team to discuss device availability, fleet requirements, installation coordination and tracking support. Exact model approval, vehicle eligibility and activation must be confirmed for the relevant Punjab authority process.",
    localContext: "This Punjab-wide guide covers enquiries from Ludhiana, Amritsar, Jalandhar, Patiala, Bathinda, Mohali, Dera Bassi, Zirakpur, Kharar and other districts. Requirements depend on vehicle registration, permit category and the current state process.",
    useCases: ["Eligible public-service and passenger transport vehicles", "Bus, taxi and contract-carriage fleet operators", "Fleet owners seeking AIS-140 VLTD device supply and installation coordination"],
    planning: ["Share the vehicle registration state, category, permit type and fleet quantity.", "Ask NAVII GPS to confirm the available AIS-140 VLTD model and its current supporting documents.", "Verify model acceptance, activation, panic-button and backend requirements with the competent Punjab authority.", "Confirm device, SIM, platform, installation and renewal charges before ordering."],
    sourceUrl: "https://www.punjabtransport.org/",
    sourceLabel: "Punjab Transport Department",
    nearby: [{ name: "Mohali", href: "/ais-140-gps/mohali" }, { name: "Dera Bassi", href: "/ais-140-gps/dera-bassi" }, { name: "Chandigarh", href: "/ais-140-gps/chandigarh" }],
  },
  {
    slug: "haryana",
    name: "Haryana",
    region: "Haryana, India",
    title: "AIS-140 VLTD GPS Devices in Haryana | NAVII GPS",
    description: "Looking for AIS-140 VLTD GPS devices in Haryana? Contact NAVII GPS for device availability enquiries, fleet tracking and installation coordination. Verify exact model enlistment and activation for your vehicle and state requirements.",
    intro: "AIS-140 VLTD GPS devices are available from NAVII GPS for eligible transport operators and passenger fleets across Haryana. Discuss device availability, fleet size, installation coordination and tracking support with our team. Exact model enlistment, vehicle eligibility and activation must be confirmed under the applicable Haryana process.",
    localContext: "This Haryana-wide guide supports enquiries from Panchkula, Ambala, Yamunanagar, Kurukshetra, Karnal, Panipat, Sonipat, Rohtak, Hisar, Gurugram and Faridabad. Haryana-specific model acceptance and activation should be checked independently of Chandigarh or Punjab procedures.",
    useCases: ["Eligible public-service and passenger transport vehicles", "Bus, taxi and contract-carriage fleet operators", "Fleet owners seeking AIS-140 VLTD device supply and installation coordination"],
    planning: ["Share the vehicle registration state, category, permit type and fleet quantity.", "Ask NAVII GPS to confirm the available AIS-140 VLTD model and its current supporting documents.", "Verify Haryana model enlistment, activation, panic-button and backend requirements with the competent authority.", "Confirm device, SIM, platform, installation and renewal charges before ordering."],
    sourceUrl: "https://brvlts.parivahan.gov.in/",
    sourceLabel: "Haryana VLT & EAS Portal",
    nearby: [{ name: "Panchkula", href: "/ais-140-gps/panchkula" }, { name: "Chandigarh", href: "/ais-140-gps/chandigarh" }, { name: "Mohali", href: "/ais-140-gps/mohali" }],
  },
  {
    slug: "panchkula",
    name: "Panchkula",
    region: "Panchkula, Haryana, India",
    title: "AIS-140 GPS Tracker in Panchkula | NAVII GPS",
    description: "AIS-140 GPS tracking and panic-button planning for eligible public-service fleets in Panchkula, Haryana. Confirm Haryana authority requirements, VLTD approval, activation and installation with NAVII GPS.",
    intro: "Plan AIS-140 vehicle location tracking for eligible passenger and public-service fleets operating in Panchkula. NAVII GPS can discuss device evaluation, installation coordination and fleet visibility while the vehicle owner confirms Haryana-specific approval and activation requirements with the competent authority.",
    localContext: "Panchkula is in Haryana, so operators should verify the current Haryana Transport Department and designated backend process for their vehicle category. Chandigarh's VLT portal and approval process should not be assumed to apply to Haryana-registered vehicles.",
    useCases: ["Passenger and contract-carriage fleets", "Bus and institutional transport operators", "Vehicles travelling between Panchkula, Chandigarh and Mohali"],
    planning: ["Confirm Haryana registration, permit category and whether AIS-140 fitment applies.", "Check the current Haryana-approved VLTD list, activation and panic-button requirements.", "Validate the SIM/communication profile and connection to the required state backend.", "Test location and emergency-alert delivery with the required stakeholders before rollout."],
    sourceUrl: "https://panchkula.nic.in/",
    sourceLabel: "Panchkula District Administration",
    nearby: [{ name: "Chandigarh", href: "/ais-140-gps/chandigarh" }, { name: "Mohali", href: "/ais-140-gps/mohali" }, { name: "Dera Bassi", href: "/ais-140-gps/dera-bassi" }],
  },
];

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ city: slug }));
}

async function getGuide(city: string) {
  return guides.find((guide) => guide.slug === city);
}

type PageProps = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city } = await params;
  const guide = await getGuide(city);
  if (!guide) return { title: "AIS-140 City Guide Not Found", robots: { index: false, follow: false } };
  const url = `https://naviigps.com/ais-140-gps/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    keywords: uniqueKeywords([
      `AIS-140 GPS tracker ${guide.name}`,
      `AIS-140 VLTD GPS device ${guide.name}`,
      `AIS-140 VLTD device availability ${guide.name}`,
      `AIS-140 GPS device supplier ${guide.name}`,
      `AIS 140 GPS device ${guide.name}`,
      `AIS-140 vehicle tracking ${guide.name}`,
      `AIS-140 panic button ${guide.name}`,
      `VLTD installation ${guide.name}`,
      `AIS-140 GPS for buses ${guide.name}`,
      "AIS-140 GPS tracking system",
      "vehicle location tracking device",
    ]),
    alternates: { canonical: url },
    openGraph: { title: guide.title, description: guide.description, url, siteName: "NAVII GPS INDIA", type: "website", images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: `AIS-140 GPS tracking in ${guide.name}` }] },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.description, images: ["/og-image.jpg"] },
  };
}

export default async function AIS140CityPage({ params }: PageProps) {
  const { city } = await params;
  const guide = await getGuide(city);
  if (!guide) notFound();
  const url = `https://naviigps.com/ais-140-gps/${guide.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${url}#webpage`, url, name: guide.title, description: guide.description, inLanguage: "en-IN", isPartOf: { "@id": "https://naviigps.com/#website" } },
      { "@type": "Service", "@id": `${url}#service`, name: `AIS-140 GPS deployment planning in ${guide.name}`, serviceType: "AIS-140 vehicle location tracking deployment planning", provider: { "@type": "Organization", name: "NAVII GPS INDIA (OPC) PRIVATE LIMITED" }, areaServed: { "@type": guide.slug === "punjab" || guide.slug === "haryana" ? "State" : "City", name: guide.name }, url },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://naviigps.com/" }, { "@type": "ListItem", position: 2, name: "AIS-140 GPS", item: "https://naviigps.com/ais-140-gps" }, { "@type": "ListItem", position: 3, name: guide.name, item: url }] },
    ],
  };

  return (
    <>
      <Header />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <section className="relative overflow-hidden bg-gradient-to-br from-[#030B1B] via-[#08224A] to-[#123D80] py-20 text-white md:py-28">
          <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-cyan-400/15 blur-[110px]" />
          <div className="relative mx-auto max-w-7xl px-6">
            <p className="text-sm font-bold tracking-[.2em] text-cyan-200">NAVII GPS · AIS-140 LOCAL GUIDE</p>
            <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">AIS-140 GPS Tracking in {guide.name}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-200">{guide.intro}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact" className="rounded-xl bg-cyan-500 px-6 py-4 font-semibold text-slate-950 hover:bg-cyan-400">Discuss Your Fleet Requirement</Link>
              <Link href="/ais-140-gps" className="rounded-xl border border-white/30 px-6 py-4 font-semibold text-white hover:bg-white/10">AIS-140 Solution Overview</Link>
            </div>
          </div>
        </section>
        <section className="bg-white py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <p className="text-sm font-bold tracking-[.18em] text-blue-700">LOCAL DEPLOYMENT CONTEXT</p>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900">AIS-140 vehicle tracking for {guide.name} operators</h2>
              <p className="mt-5 leading-8 text-slate-600">{guide.localContext}</p>
              <h3 className="mt-9 text-xl font-bold text-slate-900">Fleet types to review</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">{guide.useCases.map((item) => <li key={item} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-slate-700">{item}</li>)}</ul>
              <p className="mt-7 text-sm leading-6 text-slate-500">Authority reference: <a className="text-blue-700 underline" href={guide.sourceUrl} target="_blank" rel="noreferrer">{guide.sourceLabel}</a>. Check current rules and activation steps directly before ordering.</p>
            </div>
            <aside className="rounded-3xl bg-[#06142E] p-8 text-white">
              <h2 className="text-2xl font-bold">Plan an AIS-140 installation</h2>
              <p className="mt-4 leading-7 text-slate-300">Share the vehicle registration state, permit type, vehicle category, fleet size and installation location. NAVII GPS will help review the requirements and quote compatible options separately.</p>
              <p className="mt-6 text-sm leading-7 text-slate-300">NAVII GPS INDIA (OPC) PRIVATE LIMITED<br />SCO 46, 2nd Floor, GBP Business Square,<br />Barwala Road, Dera Bassi, Punjab – 140507, India</p>
              <a href="tel:+918899729705" className="mt-6 inline-block rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950">Call +91 88997 29705</a>
              <a href="https://wa.me/917717394007?text=Hello%20NAVII%20GPS%2C%20I%20need%20AIS-140%20GPS%20details%20for%20my%20fleet." className="mt-3 inline-block rounded-xl border border-cyan-300/40 px-5 py-3 font-semibold text-cyan-100">WhatsApp AIS-140 Enquiry</a>
            </aside>
          </div>
        </section>
        <section className="bg-slate-50 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-3xl font-extrabold text-slate-900">AIS-140 deployment checklist for {guide.name}</h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600">AIS-140 applicability and backend steps depend on vehicle category and state process. Use this checklist to prepare a technically clear enquiry.</p>
            <ol className="mt-8 grid gap-5 md:grid-cols-2">{guide.planning.map((item, index) => <li key={item} className="rounded-2xl border border-slate-200 bg-white p-6"><span className="text-sm font-bold text-cyan-700">STEP 0{index + 1}</span><p className="mt-3 leading-7 text-slate-700">{item}</p></li>)}</ol>
          </div>
        </section>
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-3xl font-extrabold text-slate-900">Nearby AIS-140 service areas</h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600">For vehicles operating across state borders, confirm the registration state and applicable authority process rather than assuming one city&apos;s activation rules apply everywhere.</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{guide.nearby.map((place) => <Link key={place.href} href={place.href} className="rounded-xl border border-slate-200 p-5 font-semibold text-blue-700 hover:border-cyan-400 hover:bg-cyan-50">AIS-140 GPS in {place.name} →</Link>)}</div>
            <div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold"><Link href="/gps-tracker/chandigarh" className="text-blue-700 underline">General GPS tracking in Chandigarh</Link><Link href="/gps-tracker/punjab" className="text-blue-700 underline">Punjab GPS coverage</Link><Link href="/gps-tracker/haryana" className="text-blue-700 underline">Haryana GPS coverage</Link><Link href="/products" className="text-blue-700 underline">Explore GPS products</Link></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
