import { uniqueKeywords } from "@/lib/seo/trackingSolutions";
import { PageSchema } from "@/components/seo/PageSchema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatInrPaise } from "@/lib/product-pricing";
import { shopOffers } from "@/lib/shop-offers";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { products } from "@/components/products/data/productsData";
import ProductHero from "@/components/products/details/ProductHero";
import ProductGallery from "@/components/products/details/ProductGallery";
import ProductFeatures from "@/components/products/details/ProductFeatures";
import ProductSpecifications from "@/components/products/details/ProductSpecifications";
import ProductDownloads from "@/components/products/details/ProductDownloads";
import RelatedProducts from "@/components/products/details/RelatedProducts";
import ProductCTA from "@/components/products/details/ProductCTA";

interface PageProps { params: Promise<{ slug: string }>; }
export function generateStaticParams() { return products.map((product) => ({ slug: product.slug })); }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return { title: "Product Not Found", robots: { index: false, follow: false } };
  const productUrl = product.slug === "d6-dash-dual-dash-camera" ? `https://shop.naviigps.com/products/${product.slug}` : `https://naviigps.com/products/${product.slug}`;
  const productImage = product.image ? (product.image.startsWith("http") ? product.image : `https://naviigps.com${product.image}`) : "https://naviigps.com/og-image.jpg";
  const isG17 = product.slug === "g17-gps-tracker";
  const isBT50 = product.slug === "bt50-vehicle-gps-tracker";
  const isGX03 = product.slug === "gx03-gps-tracker";
  const isS15 = product.slug === "s15-wireless-magnetic-gps-tracker";
  const isD6Dash = product.slug === "d6-dash-dual-dash-camera";
  const isBT50 = product.slug === "bt50-vehicle-gps-tracker";
  const isGX03 = product.slug === "gx03-gps-tracker";
  const isS15 = product.slug === "s15-wireless-magnetic-gps-tracker";
  const isAIDashCamera = product.slug === "ai-dash-camera";
  const isFuelSensor = product.slug === "fuel-monitoring-sensor";
  const isSmartELock = product.slug === "smart-e-lock";
  const isVehicleGps = product.category === "Vehicle GPS";
  const seoTitle = isD6Dash
    ? "D6 DASH Dual Dash Camera | 1080P Full HD"
    : isG17
    ? "G17 GPS Tracker for Cars & Fleets"
    : isBT50
      ? "BT50 Vehicle GPS Tracker | 9V-90V"
      : isGX03
        ? "GX03 GPS Tracker"
        : isS15
          ? "S15 Wireless Magnetic GPS Tracker"
          : isAIDashCamera
        ? "AI Dash Camera for Vehicles & Fleets"
        : isFuelSensor
          ? "Fuel Monitoring Sensor for Fleets"
          : isSmartELock
            ? "Smart E-Lock for Cargo & Fleet Security"
            : isVehicleGps ? `${product.name} - GPS Tracking Device` : product.name;
  const seoDescription = isD6Dash
    ? "NAVII GPS D6 DASH dual dash camera with 1080P Full HD video, 12MP images, 2.4-inch LCD, 170-degree front lens, WDR and IR LED night vision, G-sensor protection and loop recording."
    : isG17
    ? "G17 GPS Tracker for cars, trucks, buses and commercial fleets with real-time GPS tracking, ignition monitoring, route history, geofencing and fleet alerts."
    : isBT50
      ? "BT50 vehicle GPS tracker with 9V-90V input. Confirm protocol and platform compatibility for the exact supplied unit before ordering."
      : isGX03
        ? "Explore the NAVII GX03 GPS tracking device. Confirm protocol, power, installation and platform compatibility for your exact unit before ordering."
        : isS15
          ? "Explore the NAVII S15 wireless magnetic GPS tracker. Confirm battery runtime, charging, mounting and platform compatibility for your supplied unit."
          : isAIDashCamera
        ? "AI dash camera for commercial vehicles and fleets with journey recording, event review, video telematics and driver-safety monitoring from NAVII GPS."
        : isFuelSensor
          ? "Fuel monitoring sensor for fleets with fuel-level visibility, refill monitoring, consumption reports and fuel-theft alert support from NAVII GPS."
          : isSmartELock
            ? "Smart E-Lock for cargo and logistics security with tamper monitoring, access history and configurable alerts from NAVII GPS."
            : product.shortDescription;
  return {
    title: seoTitle,
    description: seoDescription,
    keywords: uniqueKeywords(isG17
      ? ["G17 GPS Tracker", "G17 GPS tracker for car", "G17 vehicle GPS tracker", "GPS tracker for cars", "GPS tracker for commercial vehicles", "vehicle tracking device", "real-time vehicle tracking", "commercial vehicle GPS tracking", "fleet GPS tracker", "GPS tracking device India"]
      : isBT50
        ? ["BT50 GPS Tracker", "BT50 vehicle GPS tracker", "BT50 GPS tracking device", "GPS tracker for vehicle", "vehicle GPS tracker India", "9V-90V GPS tracker", "commercial vehicle GPS tracker", "real-time vehicle tracking", "fleet GPS tracking device", "vehicle tracking system"]
        : isGX03
          ? ["GX03 GPS tracker", "GX03 vehicle GPS device", "GX03 GPS tracking device India", "vehicle tracking device", "NAVII GPS GX03"]
          : isS15
            ? ["S15 wireless GPS tracker", "S15 magnetic GPS tracker", "wireless magnetic GPS tracker", "magnetic GPS tracking device", "NAVII GPS S15"]
            : isAIDashCamera
          ? ["AI dash camera for vehicles", "AI dash camera India", "AI dash camera for commercial vehicles", "vehicle dash camera", "fleet dash camera", "AI camera for fleet management", "video telematics camera", "driver safety camera", "fleet video monitoring", "AI dashcam India", "dash camera for trucks", "commercial vehicle dash camera"]
          : isFuelSensor
            ? ["fuel monitoring sensor", "fuel monitoring system for vehicles", "vehicle fuel monitoring system", "fuel level sensor for vehicles", "fuel monitoring system India", "fuel theft monitoring system", "fleet fuel monitoring", "fuel level monitoring for trucks", "fuel consumption monitoring", "GPS fuel monitoring system"]
            : isSmartELock
              ? ["Smart E-Lock", "smart e-lock for vehicles", "electronic cargo lock", "vehicle smart lock", "cargo security lock", "fleet cargo security", "electronic lock for trucks", "tamper monitoring system", "logistics security solution", "smart e-lock India"]
              : undefined),
    alternates: { canonical: productUrl },
    openGraph: { title: seoTitle, description: seoDescription, url: productUrl, siteName: "NAVII GPS INDIA", type: "website", images: [{ url: productImage, alt: product.name }] },
    twitter: { card: "summary_large_image", title: seoTitle, description: seoDescription, images: [productImage] },
  };
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const productUrl = product.slug === "d6-dash-dual-dash-camera" ? `https://shop.naviigps.com/products/${product.slug}` : `https://naviigps.com/products/${product.slug}`;
  const isG17 = product.slug === "g17-gps-tracker";
  const isD6Dash = product.slug === "d6-dash-dual-dash-camera";
  const shopOffer = shopOffers.find((offer) => offer.productHref === `/products/${product.slug}`);
  const devicePrice = shopOffer?.variants[0]?.baseInr;
  const chargeDisclosure = "Airtel SIM, GPS software/platform and shipping/handling are extra charges, separate from the device price. Installation, availability and final charges are confirmed before ordering.";
  const breadcrumbStructuredData = { "@context": "https://schema.org", "@type": "BreadcrumbList", "@id": `${productUrl}#breadcrumb`, itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: isD6Dash ? "https://shop.naviigps.com/" : "https://naviigps.com/" },
    { "@type": "ListItem", position: 2, name: "Products", item: isD6Dash ? "https://shop.naviigps.com/" : "https://naviigps.com/products" },
    { "@type": "ListItem", position: 3, name: product.name, item: productUrl },
  ] };
  const d6Faq = isD6Dash ? [
    { "@type": "Question", name: "What is the D6 DASH camera resolution?", acceptedAnswer: { "@type": "Answer", text: "The listing specifies 1080P Full HD video and 12MP image resolution." } },
    { "@type": "Question", name: "Does the D6 DASH include a rear camera?", acceptedAnswer: { "@type": "Answer", text: "Yes. The product is listed as a front-and-rear dual car dashboard camera. The rear-camera resolution is not specified in the source listing." } },
    { "@type": "Question", name: "Does the D6 DASH support night recording?", acceptedAnswer: { "@type": "Answer", text: "The listing describes an f/1.8 aperture, WDR and IR LED night-vision support." } },
    { "@type": "Question", name: "How does the G-sensor work?", acceptedAnswer: { "@type": "Answer", text: "The built-in G-sensor can detect a sudden shake or collision and lock the related video so it is not overwritten by normal loop recording." } },
    { "@type": "Question", name: "Does the D6 DASH support loop recording?", acceptedAnswer: { "@type": "Answer", text: "Yes. Seamless loop recording overwrites older unlocked footage as storage fills." } },
  ] : [];
  const g17Faq = isG17 ? [
    { "@type": "Question", name: "What is the G17 GPS Tracker?", acceptedAnswer: { "@type": "Answer", text: "The G17 is a wired vehicle GPS tracker for cars, trucks, buses and commercial fleets, with real-time location monitoring and configurable vehicle tracking functions." } },
    { "@type": "Question", name: "Can the G17 track commercial vehicles?", acceptedAnswer: { "@type": "Answer", text: "Yes. The G17 is positioned for commercial vehicle and fleet deployments, including cars, trucks and buses, subject to the selected installation and platform configuration." } },
    { "@type": "Question", name: "What tracking features does the G17 support?", acceptedAnswer: { "@type": "Answer", text: "Supported deployments can include real-time location, ignition status, route history, trip playback, geofencing and overspeed alerts through a compatible GPS tracking platform." } },
    { "@type": "Question", name: "How can I monitor a G17 GPS Tracker?", acceptedAnswer: { "@type": "Answer", text: "Supported G17 deployments can be monitored through the NAVII GPS web and mobile tracking platform after the device is installed and configured." } },
  ] : [];

  const bt50Faq = isBT50 ? [
    { "@type": "Question", name: "What is the BT-50 GPS Tracker?", acceptedAnswer: { "@type": "Answer", text: "The BT-50 is a wired vehicle GPS tracking device with a stated 9V-90V input range. Confirm protocol and platform compatibility for the exact hardware before installation." } },
    { "@type": "Question", name: "What is the BT-50 input voltage?", acceptedAnswer: { "@type": "Answer", text: "The BT-50 product information lists a 9V-90V input range. Check the label and datasheet for the exact supplied unit." } },
    { "@type": "Question", name: "Does BT-50 support all GPS platforms?", acceptedAnswer: { "@type": "Answer", text: "Platform support depends on the device protocol and firmware. Confirm compatibility with NAVII GPS before purchase or installation." } },
    { "@type": "Question", name: "Are SIM, software and shipping included in the device price?", acceptedAnswer: { "@type": "Answer", text: "No. The device price is separate. SIM, GPS software/platform and shipping/handling are additional charges and applicable GST is shown separately." } },
  ] : [];
  const gx03Faq = isGX03 ? [
    { "@type": "Question", name: "What is the NAVII GX03?", acceptedAnswer: { "@type": "Answer", text: "GX03 is listed as a vehicle GPS tracking device. Confirm the exact hardware revision and supported functions with NAVII GPS before ordering." } },
    { "@type": "Question", name: "Which protocol does GX03 use?", acceptedAnswer: { "@type": "Answer", text: "Protocol support must be confirmed for the exact supplied GX03 unit and firmware. Do not assume compatibility from the model name alone." } },
    { "@type": "Question", name: "Can GX03 connect to NAVII GPS?", acceptedAnswer: { "@type": "Answer", text: "NAVII GPS can review compatibility once the device label, firmware and protocol details are confirmed." } },
    { "@type": "Question", name: "Are SIM, software and shipping included in the device price?", acceptedAnswer: { "@type": "Answer", text: "No. SIM, GPS software/platform and shipping/handling are additional charges beyond the device price; applicable GST is shown separately." } },
  ] : [];
  const s15Faq = isS15 ? [
    { "@type": "Question", name: "What is the S15 Wireless Magnetic GPS Tracker?", acceptedAnswer: { "@type": "Answer", text: "S15 is listed as a wireless magnetic GPS tracking device. Confirm the intended use and exact hardware revision with NAVII GPS before ordering." } },
    { "@type": "Question", name: "How long does the S15 battery last?", acceptedAnswer: { "@type": "Answer", text: "Battery runtime depends on the exact hardware, battery condition, reporting interval and operating conditions. Ask NAVII GPS for the supplied unit's datasheet rather than relying on an assumed runtime." } },
    { "@type": "Question", name: "How is the S15 charged and mounted?", acceptedAnswer: { "@type": "Answer", text: "Confirm charging requirements and mounting suitability for the exact supplied unit before installation." } },
    { "@type": "Question", name: "Are SIM, software and shipping included in the device price?", acceptedAnswer: { "@type": "Answer", text: "No. SIM, GPS software/platform and shipping/handling are additional charges beyond the device price; applicable GST is shown separately." } },
  ] : [];
  const productFaq = isG17 ? g17Faq : isBT50 ? bt50Faq : isGX03 ? gx03Faq : isS15 ? s15Faq : isD6Dash ? d6Faq : [];
  const productStructuredData = {
    "@context": "https://schema.org", "@type": "Product", "@id": `${productUrl}#product`,
    name: product.name, description: product.description, url: productUrl,
    ...(product.gallery.length ? { image: product.gallery.map((image) => image.startsWith("http") ? image : `https://naviigps.com${image}`) } : {}), category: product.category,
    ...(product.priceInclusiveGstInr !== undefined ? { offers: { "@type": "Offer", priceCurrency: "INR", price: product.priceInclusiveGstInr } } : {}),
    additionalProperty: product.specifications.map((spec) => ({ "@type": "PropertyValue", name: spec.label, value: spec.value })),
  };
  const structuredData = [productStructuredData, breadcrumbStructuredData, ...(productFaq.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: productFaq }] : [])];
  return (<><PageSchema path={productUrl} name={product.name} description={product.shortDescription} type="ItemPage" /><Header /><main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /><ProductHero product={product} />{shopOffer && <section className="border-y border-slate-200 bg-white py-10"><div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-5 px-6 md:flex-row md:items-center"><div><p className="text-xs font-bold tracking-[.16em] text-blue-700">DEVICE PRICE &amp; ORDER DETAILS</p><h2 className="mt-2 text-2xl font-bold text-slate-900">Device price: {devicePrice !== undefined ? formatInrPaise(devicePrice * 100) : "Request a quote"} <span className="text-base font-medium text-slate-500">+ applicable GST</span></h2><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{chargeDisclosure}</p></div><Link href="/shop-now" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800">View itemised charges</Link></div></section>}<ProductGallery product={product} /><ProductFeatures product={product} /><ProductSpecifications product={product} /><ProductDownloads product={product} />{isD6Dash && <section className="bg-slate-50 py-14"><div className="mx-auto max-w-5xl px-6"><div className="text-center"><h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">D6 DASH Dual Dash Camera – Frequently Asked Questions</h2><p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">Key details about video recording, night visibility and footage protection.</p></div><div className="mt-10 grid gap-6 md:grid-cols-2">{d6Faq.map((faq) => <div key={faq.name} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-bold text-slate-900">{faq.name}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{faq.acceptedAnswer.text}</p></div>)}</div></div></section>}{isG17 && <section className="bg-slate-50 py-14"><div className="mx-auto max-w-5xl px-6"><div className="text-center"><h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">G17 GPS Tracker for Cars, Trucks & Fleets</h2><p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">The NAVII G17 GPS Tracker is designed for vehicle tracking and fleet visibility, helping businesses monitor connected cars, trucks, buses and commercial vehicles from a centralized GPS tracking platform.</p></div><div className="mt-10 grid gap-6 md:grid-cols-2">{g17Faq.map((faq) => <div key={faq.name} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-bold text-slate-900">{faq.name}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{faq.acceptedAnswer.text}</p></div>)}</div></div></section>}{(isGX03 || isS15 || isBT50) && <section className="bg-slate-50 py-14"><div className="mx-auto max-w-5xl px-6"><div className="text-center"><h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">{product.name}: Frequently Asked Questions</h2><p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">Review product compatibility, installation requirements and separate service charges before choosing a device for your vehicle or fleet.</p></div><div className="mt-10 grid gap-6 md:grid-cols-2">{productFaq.map((faq) => <div key={faq.name} className="rounded-2xl border border-slate-200 bg-white p-6"><h3 className="font-bold text-slate-900">{faq.name}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{faq.acceptedAnswer.text}</p></div>)}</div></div></section>}<RelatedProducts product={product} /><ProductCTA product={product} /></main><Footer /></>);
}
