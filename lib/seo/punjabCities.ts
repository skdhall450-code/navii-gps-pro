import { sunamGuide } from "@/lib/seo/sangrurSunamGuides";
import { dharKalanGuide, sujanpurGuide } from "@/lib/seo/pathankotTownGuides";
import { talwandiSaboGuide } from "@/lib/seo/bathindaGuides";
import { ajnalaGuide } from "@/lib/seo/amritsarAjnalaGuides";
import { phagwaraGuide } from "@/lib/seo/jalandharPhagwaraGuides";
import { khannaGuide } from "@/lib/seo/ludhianaGuides";
import { generateLocalKeywords, uniqueKeywords } from "@/lib/seo/trackingSolutions";
import type { Metadata } from "next";

import { punjabDistricts } from "@/lib/seo/punjabDistricts";

export type PunjabCitySeo = {
  slug: string;
  name: string;
  districtSlug: string;
  districtName: string;
  nearbyLocations: string[];
  sectors: string[];
  localAreas?: string[];
  localContext: string;
  planningNote: string;
  guide?: { source?: string; sourceLabel?: string; description: string; cases: { title: string; text: string }[]; faqs: { question: string; answer: string }[] };
};

const operatingProfiles = [
  "daily dispatch, customer-service vehicles and town-to-district movements",
  "commercial deliveries, return trips and mixed urban-rural operations",
  "scheduled fleet routes, field teams and time-sensitive vehicle movements",
  "local distribution, institutional vehicles and connections to regional roads",
  "industrial journeys, staff transport and multi-stop fleet operations",
  "agricultural supply routes, market movements and seasonal fleet activity",
];

export function toPunjabCitySlug(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const priorityGuides: Record<string, NonNullable<PunjabCitySeo["guide"]>> = {
"rajpura": {
  "description": "Plan GPS tracking in Rajpura for warehouse dispatches and booked technical visits. Match equipment references, collection readiness and vehicle handover records.",
  "cases": [
    {
      "title": "Separate gate arrival from loading readiness",
      "text": "For a Rajpura warehouse or supplier visit, record the agreed vehicle entrance, booking reference and receiving contact before dispatch. Review supported arrival events alongside the gate register. Waiting outside a premises, entering the yard and being ready for loading are different events; a town-wide geofence cannot distinguish them."
    },
    {
      "title": "Track the dispatch reference through a vehicle change",
      "text": "If a Rajpura dispatch is reassigned to another vehicle, keep the consignment reference with both assignments and the effective handover time. Record the receiving confirmation in the dispatch system. Compare each vehicle journey with its own leg; nearby map positions cannot prove goods were transferred or establish the load quantity."
    },
    {
      "title": "Close part deliveries and returns independently",
      "text": "When a vehicle serves Rajpura and continues to another destination, record which goods were accepted locally and which remain for onward delivery. Mark rejected or returned items in the delivery record and give the return trip a clear destination. Pilot a representative round and compare available trip exports with acknowledgements before relying on reports for reconciliation."
    },
    {
      "title": "Confirm the booked technical destination in Rajpura",
      "text": "NSIC lists a Technical Services Centre in Rajpura, Punjab. For a booked technical visit in the area, record the actual organisation, receiving section, appointment or job reference and agreed vehicle entrance. Confirm the requested service and any item acceptance requirements with the receiving organisation before dispatch. The location reference does not establish an NSIC affiliation with NAVII GPS or guarantee a service for a particular item."
    },
    {
      "title": "Keep equipment identity separate from vehicle movement",
      "text": "When an authorised Rajpura visit includes leaving equipment or collecting it later, retain the item or serial reference, accessories list and handover acknowledgement under the job record. Confirm release readiness and the person authorised to collect before arranging another trip. A vehicle stop cannot identify an item, verify that work passed inspection or prove that the correct accessories returned. Pilot a drop-off and later collection, comparing supported trip reports with both handovers."
    }
  ],
  "faqs": [
    {
      "question": "Does reaching a Rajpura warehouse mean loading has started?",
      "answer": "No. A supported location event only helps identify the vehicle arrival. Use the gate, loading and dispatch records to distinguish waiting, loading readiness and departure."
    },
    {
      "question": "How should Rajpura part deliveries be checked against GPS records?",
      "answer": "Keep a delivery reference and receiving acknowledgement for each stop, including rejected goods and returns. Review the relevant vehicle trip separately. GPS location alone cannot identify quantities delivered or remaining cargo."
    },
    {
      "question": "Does a Rajpura technical-centre location mean a particular service is available?",
      "answer": "No. Confirm the receiving organisation, requested work, appointment and acceptance requirements directly before dispatch. This is independent vehicle-planning guidance and does not claim a NAVII GPS partnership with NSIC or any technical centre."
    },
    {
      "question": "Can GPS verify which equipment was collected in Rajpura?",
      "answer": "No. Match the collection with the item or serial reference, accessories list and authorised handover acknowledgement. Vehicle trip history supports the journey review but cannot identify the equipment or verify completed technical work."
    }
  ],
  "source": "https://patiala.nic.in/tehsil/",
  "sourceLabel": "Patiala district administration"
},
"kurali": {
  "description": "GPS tracking in Kurali for collection rounds and service fleets. Plan repeat depot visits, route records and installation checks for Kharar and Mohali trips.",
  "cases": [
    {
      "title": "Keep collection and return stops separate",
      "text": "For a Kurali-based vehicle collecting goods from several suppliers, record the pickup sequence, expected loads and final return depot before departure. Review outward collection stops separately from the return journey. Use a collection register to confirm what was loaded; a map position or geofence event cannot identify the goods on board."
    },
    {
      "title": "Review multiple visits to the same depot",
      "text": "A vehicle making several Kurali delivery rounds may enter the same depot more than once in a day. Compare each departure and return timestamp with the dispatch record instead of counting one long daily trip. Agree how the team records loading breaks and driver changes so a repeated visit is not confused with a tracking fault."
    },
    {
      "title": "Check the complete working day before rollout",
      "text": "If your Kurali vehicles also visit Kharar or Mohali, test a representative working day with local stops, an onward trip and the final return. Review fresh location timestamps, available trip history and supported alerts with the dispatcher. Confirm installation access, vehicle power compatibility and renewal costs with NAVII GPS before adding the rest of the fleet."
    }
  ],
  "faqs": [
    {
      "question": "How can I review several Kurali collection rounds in one day?",
      "answer": "Record the planned supplier stops and depot returns for each round. Compare them with available trip history and geofence timestamps, then use the collection register to confirm goods received. Tracking events alone do not establish the load or quantity collected."
    },
    {
      "question": "What should I share when requesting GPS installation in Kurali?",
      "answer": "Provide vehicle models, fleet size, usual routes, parking location and a suitable fitting window. Contact the NAVII GPS team in Dera Bassi to confirm installation arrangements, compatible hardware and the device, SIM, platform and renewal quotation."
    }
  ]
},
"zirakpur": {
  "description": "GPS tracking in Zirakpur for delivery fleets and shared vehicles. Plan customer stops, driver handovers and reporting checks on connected Tricity trips.",
  "cases": [
    {
      "title": "Separate local deliveries from through journeys",
      "text": "For a vehicle serving Zirakpur and continuing to Dera Bassi, Chandigarh or Mohali, record which stops are actual customer appointments. Review the local delivery leg separately from the onward journey. A passing vehicle can cross a geofence without completing a delivery, so reconcile trip history with the driver's delivery record."
    },
    {
      "title": "Choose the correct entrance for each stop",
      "text": "When a Zirakpur delivery address has more than one entrance or a separate loading point, agree the usable entry with the customer before setting the stop boundary. Pilot arrival and departure alerts at that point. Review repeated boundary events with the dispatcher before changing a geofence or assuming multiple visits."
    },
    {
      "title": "Keep shared-vehicle handovers clear",
      "text": "For a Zirakpur vehicle used by more than one driver, record the vehicle, driver assignment and handover time in the operating log. Compare trip timestamps with the relevant shift when investigating a route change. Confirm tracker power, SIM plan, reporting settings and authorised account access before starting regular use."
    }
  ],
  "faqs": [
    {
      "question": "How can I review Zirakpur deliveries and onward trips separately?",
      "answer": "Agree the delivery stops and onward destination before dispatch, then review each leg in trip history. Check geofence timestamps against the driver's delivery record; a reported arrival alone does not confirm that goods were handed over."
    },
    {
      "question": "How do I arrange installation for a vehicle based in Zirakpur?",
      "answer": "Contact the NAVII GPS team in Dera Bassi with the vehicle model, parking location and preferred fitting time. Confirm installation arrangements, compatible hardware and the full device, SIM, platform and renewal quotation before booking."
    }
  ]
},
"kharar": {
  "description": "GPS tracking in Kharar for service vehicles and scheduled pickups. Plan repeat visits, route changes and reporting checks for Mohali and Kurali journeys.",
  "cases": [
    {
      "title": "Organise repeat service rounds in Kharar",
      "text": "For a Kharar service vehicle visiting several customers, list the appointments in order and identify any sites that need repeat visits. Compare the recorded stop sequence with the day's work log. Keep customer completion notes separately so a short stop or nearby road movement is not mistaken for a completed job."
    },
    {
      "title": "Record changes to scheduled pickup routes",
      "text": "For scheduled pickups around Kharar, agree the approved stops, pickup windows and dispatcher responsible for changes. When a stop is temporarily moved, update the operating plan and review the relevant geofence before the next trip. Confirm supported alert behaviour with a pilot; do not infer passenger boarding from the vehicle's position."
    },
    {
      "title": "Check the return leg from Mohali or Kurali",
      "text": "If a Kharar-based vehicle also works in Mohali or Kurali, include the return journey in your installation trial. Check the latest reported time at the destination and again on return. Review gaps with the installer or dispatcher, and agree how to follow up when a vehicle has not sent a fresh update."
    }
  ],
  "faqs": [
    {
      "question": "Can GPS records confirm a Kharar customer visit was completed?",
      "answer": "Trip history and supported geofence events can help review the vehicle's reported movements. Confirm job completion with the customer or service record; location data alone does not establish that work was performed."
    },
    {
      "question": "What information is needed for a Kharar fleet quotation?",
      "answer": "Share vehicle models, fleet size, usual stops, parking location and reporting needs with NAVII GPS. Ask for hardware, SIM, platform, installation and renewal charges, and confirm fitting arrangements for your Kharar location before booking."
    }
  ]
},
  "dera-bassi": {
    "description": "Plan GPS tracking in Dera Bassi for dispatch vehicles and commercial fleets. Review installation enquiries, depot geofences and connected Tricity journeys.",
    "cases": [
      {
        "title": "Prepare a Dera Bassi installation enquiry",
        "text": "Contact NAVII GPS at SCO 46, 2nd Floor, GBP Business Square, Barwala Road, Dera Bassi, Punjab – 140507. Share the vehicle model, power supply, parking location and available fitting time. Confirm the appointment, installation arrangements and itemised quotation before bringing a vehicle or booking a visit."
      },
      {
        "title": "Separate depot waiting from the delivery journey",
        "text": "For a Dera Bassi dispatch vehicle, record the loading location, planned customer stops and return point. Place geofences around agreed premises rather than the whole town. Compare departure and return times with trip history; confirm loading delays with the dispatch team instead of treating every long stop as idle time."
      },
      {
        "title": "Test a connected Tricity route",
        "text": "If your vehicles travel from Dera Bassi to Zirakpur, Chandigarh or Mohali, pilot one representative journey before rolling out to the fleet. Check location timestamps at stops and compare the recorded route after the trip. Agree who follows up on missing updates and which dispatcher can view each vehicle."
      }
    ],
    "faqs": [
      {
        "question": "Where can I enquire about a GPS tracker in Dera Bassi?",
        "answer": "The NAVII GPS office is at SCO 46, 2nd Floor, GBP Business Square, Barwala Road, Dera Bassi, Punjab – 140507. Contact the team before visiting to confirm availability, device suitability and installation arrangements."
      },
      {
        "question": "What should I test after fitting a Dera Bassi fleet tracker?",
        "answer": "Test a real departure, customer stop and return journey. Review the latest location time, trip history, authorised account access and supported geofence alerts. Confirm any accessory functions separately with the installer before accepting the setup."
      }
    ]
  },
  "mohali": {
    "description": "Plan GPS tracking in Mohali for employee transport and service fleets. Compare pickup geofences, dispatcher access, reporting checks and installation requirements.",
    "cases": [
      {
        "title": "Plan employee pickup and shift handover",
        "text": "For Mohali employee transport, keep pickup stops separate from the office arrival geofence. Give the dispatcher a planned stop sequence and shift window, then review recorded journeys against that plan. Limit access to the vehicles each coordinator manages and confirm who handles a missed pickup report."
      },
      {
        "title": "Review multi-stop service visits",
        "text": "For a service vehicle working around Mohali, record the customer appointment order and expected return point before dispatch. Use trip history to investigate route changes and prolonged stops with the driver. A geofence event indicates a reported boundary crossing; it does not establish that the customer visit or service job was completed."
      },
      {
        "title": "Check journeys beyond Mohali",
        "text": "For fleets with stops in Kharar, Zirakpur or Chandigarh, test reporting on the actual working route. Compare the last location timestamp with the current time before interpreting a stationary marker. Include shift changes and return journeys in the pilot so the next dispatcher knows which updates need follow-up."
      }
    ],
    "faqs": [
      {
        "question": "Does the Mohali guide describe a separate NAVII GPS office?",
        "answer": "No separate Mohali office is listed in this guide. Contact the NAVII GPS team in Dera Bassi with your Mohali vehicle location to confirm installation arrangements, appointment availability and the quotation."
      },
      {
        "question": "What should a Mohali employee transport pilot include?",
        "answer": "Choose a representative pickup route and agree its stops, shift window and authorised dispatcher. Test location reporting, trip history and supported geofence alerts, then review missing updates and alert responsibilities before adding more vehicles."
      }
    ]
  }
};

export const punjabCities: PunjabCitySeo[] = punjabDistricts.flatMap(
  (district, districtIndex) => district.cities.map((name, cityIndex) => {
    const nearbyLocations = district.cities.filter((city) => city !== name);
    const operatingProfile = operatingProfiles[(districtIndex + cityIndex) % operatingProfiles.length];

    return {
      slug: toPunjabCitySlug(name),
      guide: district.slug === "sangrur" && toPunjabCitySlug(name) === "sunam" ? sunamGuide : district.slug === "pathankot" && toPunjabCitySlug(name) === "sujanpur" ? sujanpurGuide : district.slug === "pathankot" && toPunjabCitySlug(name) === "dhar-kalan" ? dharKalanGuide : district.slug === "bathinda" && toPunjabCitySlug(name) === "talwandi-sabo" ? talwandiSaboGuide : district.slug === "amritsar" && toPunjabCitySlug(name) === "ajnala" ? ajnalaGuide : district.slug === "kapurthala" && toPunjabCitySlug(name) === "phagwara" ? phagwaraGuide : district.slug === "ludhiana" && toPunjabCitySlug(name) === "khanna" ? khannaGuide : (district.slug === "sahibzada-ajit-singh-nagar" || (district.slug === "patiala" && toPunjabCitySlug(name) === "rajpura")) ? priorityGuides[toPunjabCitySlug(name)] : undefined,
      name,
      districtSlug: district.slug,
      districtName: district.name,
      nearbyLocations,
      sectors: district.sectors,
      localAreas:
        district.slug === "sahibzada-ajit-singh-nagar" && name === "Mohali"
          ? [
              "Phase 1 (Sector 55)", "Phase 2 (Sector 54)", "Phase 3A (Sector 53)", "Phase 3B1 and 3B2 (Sector 60)",
              "Phase 4 (Sector 57)", "Phase 5 (Sector 59)", "Phase 6 (Sector 56)", "Phase 7 (Sector 61)",
              "Phase 8 (Sector 62)", "Phase 9 (Sector 63)", "Phase 10 (Sector 64)", "Phase 11 (Sector 65)",
              "Sectors 48-C to 71", "Sectors 76 to 80", "IT City: Sectors 66B, 82A and 83A",
              "Sectors 88 and 89", "Sectors 90 and 91", "Sector 101 / Aerotropolis",
              "GMADA Sectors 100 to 127 (where developed)", "Aerocity", "Airport Road", "JLPL Industrial Area",
              "Mohali Industrial Area", "TDI City", "Sunny Enclave", "Sohana", "Balongi", "Kumbra",
              "Mataur", "Landran Road", "Knowledge City", "Mullanpur New Chandigarh", "Nayagaon", "Kansal", "Banur", "Landran", "Gharuan", "Mullanpur–Siswan Road", "Sohana Extension",
            ]
          : district.slug === "sahibzada-ajit-singh-nagar" && name === "Dera Bassi"
            ? ["Dera Bassi town", "Barwala Turn and Barwala Road", "Bhankharpur", "Mubarakpur", "Jawaharpur", "Handesra", "Lalru", "Lalru Mandi", "Dapper", "Industrial Focal Point Dera Bassi", "Saidpura", "Rampur Sainian", "Hasanpur", "Dera Bassi Industrial Area"]
            : district.slug === "sahibzada-ajit-singh-nagar" && name === "Zirakpur"
              ? ["VIP Road", "Patiala Road", "Chandigarh–Ambala Highway", "Lohgarh", "Dhakoli", "Baltana", "Gazipur", "Peer Muchalla", "High Ground Road", "Singhpura", "Pabhat", "Chhat", "Nabha", "Kishanpura"]
              : district.slug === "sahibzada-ajit-singh-nagar" && name === "Lalru"
                ? ["Lalru Mandi", "Industrial Focal Point", "Dapper", "Handesra", "Lalru–Banur Road", "Chandigarh–Ambala Highway", "Dappar Toll Plaza corridor", "Lalru railway station area"]
                : district.slug === "sahibzada-ajit-singh-nagar" && name === "Kharar"
                  ? ["Mundi Kharar", "Sunny Enclave", "Khanpur", "Landran Road", "Kharar–Kurali Road", "Kharar–Morinda Road", "Gharuan", "Desumajra", "Sante Majra", "Bhago Majra", "Kharar bus stand and market area"]
                  : district.slug === "sahibzada-ajit-singh-nagar" && name === "Kurali"
                    ? ["Kurali town", "Kurali Mandi", "Kurali bus stand and market area", "Kurali–Chandigarh Road", "Kurali–Morinda Road", "Kurali–Siswan Road", "Mullanpur New Chandigarh approach", "Sialba Majri approach"]
                    : undefined,
      localContext: `${name} vehicle operations in ${district.name} district can include ${operatingProfile}. Connected planning may also cover ${nearbyLocations.slice(0, 3).join(", ")} and wider Punjab routes.`,
      planningNote: `For GPS tracking around ${name}, confirm the actual vehicle routes, mobile-network availability, compatible hardware and SIM, professional installation, authorized user access and alert responsibilities before deployment.`,
    };
  }),
);

export function getPunjabCity(districtSlug: string, citySlug: string) {
  return punjabCities.find(
    (city) => city.districtSlug === districtSlug && city.slug === citySlug,
  );
}

export function getPunjabCitiesForDistrict(districtSlug: string) {
  return punjabCities.filter((city) => city.districtSlug === districtSlug);
}

export function generatePunjabCityKeywords(city: PunjabCitySeo) {
  const cityVariants = city.name === "Ferozepur" ? [city.name, "Firozpur"] : [city.name];
  return [...new Set([
    ...cityVariants.flatMap((name) => [
      `GPS tracker in ${name}`,
      `GPS tracker ${name} Punjab`,
      `vehicle tracking system ${name}`,
    ]),
    `GPS tracker ${city.name} ${city.districtName}`,
    `car GPS tracker ${city.name}`,
    `truck GPS tracking ${city.name}`,
    `fleet management software ${city.name}`,
    `commercial vehicle tracking ${city.name}`,
    `school bus GPS tracking ${city.name}`,
    `GPS tracking company ${city.name}`,
    ...(city.localAreas ?? []).flatMap((area) => [`GPS tracker ${area}`, `vehicle tracking ${area}`]),
  ])];
}

export function generatePunjabCityMetadata(city: PunjabCitySeo): Metadata {
  const url = `https://naviigps.com/gps-tracker/punjab/${city.districtSlug}/${city.slug}`;
  const description = city.guide?.description ?? `GPS trackers and fleet management software in ${city.name}, ${city.districtName} district, Punjab, for cars, trucks, buses and commercial vehicles.`;

  return {
    title: `GPS Tracker in ${city.name}, ${city.districtName}`,
    description,
    keywords: uniqueKeywords([...new Set([...generatePunjabCityKeywords(city), ...generateLocalKeywords(city.name, city.sectors)])]),
    alternates: { canonical: url },
    openGraph: {
      title: `GPS Tracker in ${city.name}, Punjab | NAVII GPS`,
      description,
      url,
      type: "website",
      images: ["/og-image.jpg"],
    },
  };
}
