import { internationalIndustries } from "@/lib/seo/internationalIndustries";
import type { MetadataRoute } from "next";
import contentRevisions from "@/lib/seo/contentRevisions.json";

import { products } from "@/components/products/data/productsData";
import { indiaStates } from "@/lib/seo/indiaStates";
import { priorityCities } from "@/lib/seo/priorityCities";
import { westIndiaCities } from "@/lib/seo/westIndiaCities";
import { internationalCountries } from "@/lib/seo/internationalCountries";
import { internationalCities } from "@/lib/seo/internationalCities";
import { haryanaDistricts } from "@/lib/seo/haryanaDistricts";
import { haryanaCities } from "@/lib/seo/haryanaCities";
import { punjabDistricts } from "@/lib/seo/punjabDistricts";
import { punjabCities } from "@/lib/seo/punjabCities";
import { delhiDistricts } from "@/lib/seo/delhiDistricts";
import { delhiAreas } from "@/lib/seo/delhiAreas";
import { uttarPradeshDistricts } from "@/lib/seo/uttarPradeshDistricts";
import { uttarPradeshCities, getUttarPradeshCityPath } from "@/lib/seo/uttarPradeshCities";
import { tamilNaduDistricts } from "@/lib/seo/tamilNaduDistricts";
import { tamilNaduCities, getTamilNaduCityPath } from "@/lib/seo/tamilNaduCities";
import { karnatakaDistricts } from "@/lib/seo/karnatakaDistricts";
import { karnatakaCities, getKarnatakaCityPath } from "@/lib/seo/karnatakaCities";
import { andhraPradeshDistricts } from "@/lib/seo/andhraPradeshDistricts";
import { andhraPradeshCities, getAndhraPradeshCityPath } from "@/lib/seo/andhraPradeshCities";
import { telanganaDistricts } from "@/lib/seo/telanganaDistricts";
import { telanganaCities, getTelanganaCityPath } from "@/lib/seo/telanganaCities";
import { keralaDistricts } from "@/lib/seo/keralaDistricts";
import { keralaCities, getKeralaCityPath } from "@/lib/seo/keralaCities";
import { maharashtraDistricts } from "@/lib/seo/maharashtraDistricts";
import { gujaratDistricts } from "@/lib/seo/gujaratDistricts";
import { maharashtraCities, getMaharashtraCityPath } from "@/lib/seo/maharashtraCities";
import { gujaratCities, getGujaratCityPath } from "@/lib/seo/gujaratCities";
import { rajasthanDistricts } from "@/lib/seo/rajasthanDistricts";
import { rajasthanCities, getRajasthanCityPath } from "@/lib/seo/rajasthanCities";
import { madhyaPradeshDistricts } from "@/lib/seo/madhyaPradeshDistricts";
import { madhyaPradeshCities, getMadhyaPradeshCityPath } from "@/lib/seo/madhyaPradeshCities";
import { chhattisgarhDistricts } from "@/lib/seo/chhattisgarhDistricts";
import { chhattisgarhCities, getChhattisgarhCityPath } from "@/lib/seo/chhattisgarhCities";
import { internationalSeoEnabled } from "@/lib/seo/internationalStatus";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://naviigps.com";
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/gps-tracker/himachal-pradesh/baddi`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/gps-tracker/himachal-pradesh/shimla`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/gps-tracker/himachal-pradesh/kangra`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/gps-tracker/himachal-pradesh/solan`, changeFrequency: "monthly", priority: 0.8 },
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/products`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/software`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/industries`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/ais-140-gps`, changeFrequency: "monthly", priority: 0.9 },
    ...["chandigarh", "panchkula", "dera-bassi", "zirakpur"].map((city) => ({
      url: `${baseUrl}/ais-140-gps/installation/${city}`,
      changeFrequency: "monthly" as const,
      priority: 0.88,
    })),
    { url: `${baseUrl}/school-bus-gps`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/gps-tracking-system-school-bus`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/truck-gps`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/logistics-fleet-gps`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/commercial-vehicle-tracking`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/gps-tracker-for-car`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/4g-gps-tracker`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/vehicle-tracking-system`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/gps-tracking-company-india`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/gps-tracker-west-india`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/gps-tracker-india`, changeFrequency: "monthly", priority: 0.95 },
    { url: `${baseUrl}/fuel-monitoring-system`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/privacy-policy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
  const productRoutes: MetadataRoute.Sitemap = products.filter((product) => product.slug !== "d6-dash-dual-dash-camera").map((product) => ({ url: `${baseUrl}/products/${product.slug}`, changeFrequency: "monthly", priority: 0.8 }));
  const stateRoutes: MetadataRoute.Sitemap = indiaStates.map((state) => ({ url: `${baseUrl}/gps-tracker/${state.slug}`, changeFrequency: "monthly", priority: state.southPriority ? 0.9 : 0.8 }));
  const cities = [...new Map([...priorityCities, ...westIndiaCities].map((city) => [city.slug, city])).values()];
  const cityRoutes: MetadataRoute.Sitemap = cities.map((city) => ({ url: `${baseUrl}/gps-tracker/${city.slug}`, changeFrequency: "monthly", priority: 0.9 }));
  const internationalRoutes: MetadataRoute.Sitemap = internationalSeoEnabled
    ? [
        ...internationalIndustries.map((item) => ({ url: `${baseUrl}/international-fleet-solutions/${item.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
        { url: `${baseUrl}/international-fleet-solutions`, changeFrequency: "monthly", priority: 0.8 },
        { url: `${baseUrl}/gps-tracker-international`, changeFrequency: "monthly", priority: 0.9 },
        ...internationalCountries.map((country) => ({ url: `${baseUrl}/gps-tracker/${country.slug}`, changeFrequency: "monthly" as const, priority: 0.9 })),
      ]
    : [];
  const internationalCityRoutes: MetadataRoute.Sitemap = internationalSeoEnabled
    ? internationalCities.map((city) => ({ url: `${baseUrl}/gps-tracker/${city.slug}`, changeFrequency: "monthly", priority: 0.85 }))
    : [];
  const haryanaDistrictRoutes: MetadataRoute.Sitemap = haryanaDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/haryana/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const haryanaCityRoutes: MetadataRoute.Sitemap = haryanaCities.filter((city) => city.slug !== city.districtSlug).map((city) => ({ url: `${baseUrl}/gps-tracker/haryana/${city.districtSlug}/${city.slug}`, changeFrequency: "monthly", priority: 0.84 }));
  const punjabDistrictRoutes: MetadataRoute.Sitemap = punjabDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/punjab/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const punjabCityRoutes: MetadataRoute.Sitemap = punjabCities.filter((city) => city.slug !== city.districtSlug).map((city) => ({ url: `${baseUrl}/gps-tracker/punjab/${city.districtSlug}/${city.slug}`, changeFrequency: "monthly", priority: 0.84 }));
  const delhiDistrictRoutes: MetadataRoute.Sitemap = delhiDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/delhi/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const delhiAreaRoutes: MetadataRoute.Sitemap = delhiAreas.filter((area) => area.slug !== area.districtSlug).map((area) => ({ url: `${baseUrl}/gps-tracker/delhi/${area.districtSlug}/${area.slug}`, changeFrequency: "monthly", priority: 0.84 }));
  const uttarPradeshDistrictRoutes: MetadataRoute.Sitemap = uttarPradeshDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/uttar-pradesh/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const uttarPradeshCityRoutes: MetadataRoute.Sitemap = uttarPradeshCities.filter((city) => city.slug !== city.districtSlug).map((city) => ({ url: `${baseUrl}${getUttarPradeshCityPath(city)}`, changeFrequency: "monthly", priority: 0.84 }));
  const tamilNaduDistrictRoutes: MetadataRoute.Sitemap = tamilNaduDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/tamil-nadu/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const tamilNaduCityRoutes: MetadataRoute.Sitemap = tamilNaduCities.map((city) => ({ url: `${baseUrl}${getTamilNaduCityPath(city)}`, changeFrequency: "monthly", priority: 0.84 }));
  const karnatakaDistrictRoutes: MetadataRoute.Sitemap = karnatakaDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/karnataka/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const karnatakaCityRoutes: MetadataRoute.Sitemap = karnatakaCities.map((city) => ({ url: `${baseUrl}${getKarnatakaCityPath(city)}`, changeFrequency: "monthly", priority: 0.84 }));
  const andhraPradeshDistrictRoutes: MetadataRoute.Sitemap = andhraPradeshDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/andhra-pradesh/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const andhraPradeshCityRoutes: MetadataRoute.Sitemap = andhraPradeshCities.map((city) => ({ url: `${baseUrl}${getAndhraPradeshCityPath(city)}`, changeFrequency: "monthly", priority: 0.84 }));
  const telanganaDistrictRoutes: MetadataRoute.Sitemap = telanganaDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/telangana/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const telanganaCityRoutes: MetadataRoute.Sitemap = telanganaCities.map((city) => ({ url: `${baseUrl}${getTelanganaCityPath(city)}`, changeFrequency: "monthly", priority: 0.84 }));
  const keralaDistrictRoutes: MetadataRoute.Sitemap = keralaDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/kerala/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const keralaCityRoutes: MetadataRoute.Sitemap = keralaCities.map((city) => ({ url: `${baseUrl}${getKeralaCityPath(city)}`, changeFrequency: "monthly", priority: 0.84 }));
  const maharashtraDistrictRoutes: MetadataRoute.Sitemap = maharashtraDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/maharashtra/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const maharashtraCityRoutes: MetadataRoute.Sitemap = maharashtraCities.map((city) => ({ url: `${baseUrl}${getMaharashtraCityPath(city)}`, changeFrequency: "monthly", priority: 0.84 }));
  const gujaratDistrictRoutes: MetadataRoute.Sitemap = gujaratDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/gujarat/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const gujaratCityRoutes: MetadataRoute.Sitemap = gujaratCities.map((city) => ({ url: `${baseUrl}${getGujaratCityPath(city)}`, changeFrequency: "monthly", priority: 0.84 }));
  const rajasthanDistrictRoutes: MetadataRoute.Sitemap = rajasthanDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/rajasthan/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const rajasthanCityRoutes: MetadataRoute.Sitemap = rajasthanCities.map((city) => ({ url: `${baseUrl}${getRajasthanCityPath(city)}`, changeFrequency: "monthly", priority: 0.84 }));
  const madhyaPradeshDistrictRoutes: MetadataRoute.Sitemap = madhyaPradeshDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/madhya-pradesh/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const madhyaPradeshCityRoutes: MetadataRoute.Sitemap = madhyaPradeshCities.map((city) => ({ url: `${baseUrl}${getMadhyaPradeshCityPath(city)}`, changeFrequency: "monthly", priority: 0.84 }));
  const chhattisgarhDistrictRoutes: MetadataRoute.Sitemap = chhattisgarhDistricts.map((district) => ({ url: `${baseUrl}/gps-tracker/chhattisgarh/${district.slug}`, changeFrequency: "monthly", priority: 0.88 }));
  const chhattisgarhCityRoutes: MetadataRoute.Sitemap = chhattisgarhCities.map((city) => ({ url: `${baseUrl}${getChhattisgarhCityPath(city)}`, changeFrequency: "monthly", priority: 0.84 }));
  const ais140StateRoutes: MetadataRoute.Sitemap = ["punjab", "haryana"].map((state) => ({ url: `${baseUrl}/ais-140-gps/${state}`, changeFrequency: "monthly", priority: 0.92 }));
  const ais140DistrictRoutes: MetadataRoute.Sitemap = [...haryanaDistricts.map((district) => ({ url: `${baseUrl}/ais-140-gps/haryana/${district.slug}`, changeFrequency: "monthly" as const, priority: 0.88 })), ...punjabDistricts.map((district) => ({ url: `${baseUrl}/ais-140-gps/punjab/${district.slug}`, changeFrequency: "monthly" as const, priority: 0.88 }))];
  const ais140TownRoutes: MetadataRoute.Sitemap = [...haryanaCities.map((city) => ({ url: `${baseUrl}/ais-140-gps/haryana/${city.districtSlug}/${city.slug}`, changeFrequency: "monthly" as const, priority: 0.82 })), ...punjabCities.map((city) => ({ url: `${baseUrl}/ais-140-gps/punjab/${city.districtSlug}/${city.slug}`, changeFrequency: "monthly" as const, priority: 0.82 }))];
  const routes: MetadataRoute.Sitemap = [...ais140StateRoutes, ...ais140DistrictRoutes, ...ais140TownRoutes, ...staticRoutes, ...stateRoutes, ...cityRoutes, ...internationalRoutes, ...internationalCityRoutes, ...haryanaDistrictRoutes, ...haryanaCityRoutes, ...punjabDistrictRoutes, ...punjabCityRoutes, ...delhiDistrictRoutes, ...delhiAreaRoutes, ...uttarPradeshDistrictRoutes, ...uttarPradeshCityRoutes, ...tamilNaduDistrictRoutes, ...tamilNaduCityRoutes, ...karnatakaDistrictRoutes, ...karnatakaCityRoutes, ...andhraPradeshDistrictRoutes, ...andhraPradeshCityRoutes, ...telanganaDistrictRoutes, ...telanganaCityRoutes, ...keralaDistrictRoutes, ...keralaCityRoutes, ...maharashtraDistrictRoutes, ...maharashtraCityRoutes, ...gujaratDistrictRoutes, ...gujaratCityRoutes, ...rajasthanDistrictRoutes, ...rajasthanCityRoutes, ...madhyaPradeshDistrictRoutes, ...madhyaPradeshCityRoutes, ...chhattisgarhDistrictRoutes, ...chhattisgarhCityRoutes, ...productRoutes];
  // Only reviewed, substantive content edits supply dates. Unknown dates stay omitted.
  // Do not replace these with the build time or a site-wide latest commit date.
  const revisions: Record<string, { lastModified: string; sourceCommit: string }> = contentRevisions;
  return routes.map((route) => {
    const revision = revisions[new URL(route.url).pathname];
    return revision ? { ...route, lastModified: revision.lastModified } : route;
  });
}
