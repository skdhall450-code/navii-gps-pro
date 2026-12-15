import { priorityGuides, type HaryanaPriorityGuide } from "@/lib/seo/haryanaPriorityGuides";
import { generateLocalKeywords, uniqueKeywords } from "@/lib/seo/trackingSolutions";
import type { Metadata } from "next";

import { haryanaDistricts } from "@/lib/seo/haryanaDistricts";

export type HaryanaCitySeo = {
  slug: string;
  name: string;
  districtSlug: string;
  districtName: string;
  nearbyLocations: string[];
  sectors: string[];
  localAreas?: string[];
  localContext: string;
  planningNote: string;
  guide?: HaryanaPriorityGuide;
};

const operatingProfiles = [
  "daily dispatch, customer-service vehicles and town-to-district movements",
  "commercial deliveries, return trips and mixed urban-rural operations",
  "scheduled fleet routes, field teams and time-sensitive vehicle movements",
  "local distribution, institutional vehicles and connections to regional roads",
  "industrial journeys, staff transport and multi-stop fleet operations",
];

export function toHaryanaCitySlug(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const haryanaCities: HaryanaCitySeo[] = haryanaDistricts.flatMap(
  (district, districtIndex) => district.cities.map((name, cityIndex) => {
    const nearbyLocations = district.cities.filter((city) => city !== name);
    const operatingProfile = operatingProfiles[(districtIndex + cityIndex) % operatingProfiles.length];

    return {
      guide: ((district.slug === "kurukshetra" && toHaryanaCitySlug(name) === "pehowa") || (district.slug === "yamunanagar" && toHaryanaCitySlug(name) === "jagadhri") || (district.slug === "sonipat" && toHaryanaCitySlug(name) === "gohana") || (district.slug === "rohtak" && toHaryanaCitySlug(name) === "meham") || (district.slug === "panipat" && toHaryanaCitySlug(name) === "samalkha") || district.slug === "panchkula" || district.slug === "ambala" || (district.slug === "karnal" && toHaryanaCitySlug(name) === "gharaunda")) ? priorityGuides[toHaryanaCitySlug(name)] : undefined,
      slug: toHaryanaCitySlug(name),
      name,
      districtSlug: district.slug,
      districtName: district.name,
      nearbyLocations,
      sectors: district.sectors,
      localAreas:
        district.slug === "panchkula" && name === "Panchkula"
          ? ["Panchkula Sectors 1 to 28", "Mansa Devi Complex (MDC)", "Industrial Area Phase I", "Industrial Area Phase II", "Sector 20 Panchkula", "Panchkula Extension", "Chandimandir", "Chandimandir Cantonment", "Ramgarh", "Bir Ghaggar", "Surajpur", "Saketri", "Barwala (Panchkula district)", "Pinjore", "Kalka", "Raipur Rani", "Morni Hills"]
          : district.slug === "panchkula" && name === "Pinjore"
            ? ["Pinjore town", "HMT Township area", "Pinjore Gardens area", "Surajpur", "Bhogpur", "Pinjore–Kalka Road", "Kalka approach"]
            : district.slug === "panchkula" && name === "Kalka"
              ? ["Kalka town", "Kalka railway station area", "Pinjore–Kalka Road", "Kalka–Parwanoo approach", "Foothill routes"]
              : district.slug === "panchkula" && name === "Barwala"
                ? ["Barwala town", "Barwala block villages", "Raipur–Barwala Road", "Suketri approach", "Naggal", "Mauli", "Tabar", "Batour"]
                : district.slug === "panchkula" && name === "Raipur Rani"
                  ? ["Raipur Rani town", "Raipur Rani block villages", "Hangola", "Sarkpur", "Sultanpur", "Bhood", "Naya Gaon", "Raipur Rani–Naraingarh Road"]
                  : undefined,
      localContext: `${name} vehicle operations in ${district.name} district can include ${operatingProfile}. Connected planning may also cover ${nearbyLocations.slice(0, 3).join(", ")} and wider Haryana routes.`,
      planningNote: `For GPS tracking around ${name}, confirm the actual vehicle routes, mobile-network availability, compatible hardware and SIM, professional installation, authorized user access and alert responsibilities before deployment.`,
    };
  }),
);

export function getHaryanaCity(districtSlug: string, citySlug: string) {
  return haryanaCities.find(
    (city) => city.districtSlug === districtSlug && city.slug === citySlug,
  );
}

export function getHaryanaCitiesForDistrict(districtSlug: string) {
  return haryanaCities.filter((city) => city.districtSlug === districtSlug);
}

export function generateHaryanaCityKeywords(city: HaryanaCitySeo) {
  return [...new Set([
    `GPS tracker in ${city.name}`,
    `GPS tracker ${city.name} Haryana`,
    `GPS tracker ${city.name} ${city.districtName}`,
    `vehicle tracking system ${city.name}`,
    `car GPS tracker ${city.name}`,
    `truck GPS tracking ${city.name}`,
    `fleet management software ${city.name}`,
    `commercial vehicle tracking ${city.name}`,
    `school bus GPS tracking ${city.name}`,
    `GPS tracking company ${city.name}`,
    ...(city.localAreas ?? []).flatMap((area) => [`GPS tracker ${area}`, `vehicle tracking ${area}`]),
  ])];
}

export function generateHaryanaCityMetadata(city: HaryanaCitySeo): Metadata {
  const url = `https://naviigps.com/gps-tracker/haryana/${city.districtSlug}/${city.slug}`;
  const description = city.guide?.description ?? `GPS trackers and fleet management software in ${city.name}, ${city.districtName} district, Haryana, for cars, trucks, buses and commercial vehicles.`;

  return {
    title: city.guide?.title ?? `GPS Tracker in ${city.name}, ${city.districtName}`,
    description,
    keywords: uniqueKeywords([...new Set([...generateHaryanaCityKeywords(city), ...generateLocalKeywords(city.name, city.sectors)])]),
    ...(city.guide ? { twitter: { card: "summary_large_image" as const, title: city.guide.title, description, images: ["/og-image.jpg"] } } : {}),
    alternates: { canonical: url },
    openGraph: {
      title: city.guide?.title ?? `GPS Tracker in ${city.name}, Haryana | NAVII GPS`,
      description,
      url,
      type: "website",
      images: ["/og-image.jpg"],
    },
  };
}
