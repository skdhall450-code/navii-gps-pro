export type PriorityCitySeo = {
  slug: string;
  name: string;
  state: string;
  stateSlug: string;
  areas: string[];
  sectors: string[];
  localContext: string;
  planningNote?: string;
};

export const priorityCities: PriorityCitySeo[] = [
  {
    slug: "chennai", name: "Chennai", state: "Tamil Nadu", stateSlug: "tamil-nadu",
    areas: ["Ambattur", "Guindy", "Sriperumbudur", "Oragadam", "Chengalpattu"], sectors: ["manufacturing logistics", "port-linked transport", "employee transportation", "urban delivery fleets"], localContext: "Chennai's industrial, port-linked and metropolitan transport operations need clear vehicle visibility across busy urban and regional routes.",
  },
  {
    slug: "bengaluru", name: "Bengaluru", state: "Karnataka", stateSlug: "karnataka",
    areas: ["Electronic City", "Whitefield", "Peenya", "Yelahanka", "Devanahalli"], sectors: ["technology company fleets", "employee transportation", "e-commerce delivery", "intercity logistics"], localContext: "Bengaluru fleets operate across technology corridors, industrial areas and rapidly growing delivery routes where central tracking supports daily coordination.",
  },
  {
    slug: "hyderabad", name: "Hyderabad", state: "Telangana", stateSlug: "telangana",
    areas: ["HITEC City", "Gachibowli", "Kukatpally", "Shamshabad", "Medchal"], sectors: ["pharma logistics", "technology company fleets", "airport-linked transport", "last-mile delivery"], localContext: "Hyderabad combines technology, pharmaceutical, airport and distribution corridors where connected vehicle tracking can improve fleet oversight.",
  },
  {
    slug: "kochi", name: "Kochi", state: "Kerala", stateSlug: "kerala",
    areas: ["Kakkanad", "Edappally", "Kalamassery", "Aluva", "Willington Island"], sectors: ["port-linked logistics", "tourism transport", "cold-chain distribution", "urban delivery fleets"], localContext: "Kochi combines port, commercial, tourism and metropolitan transport corridors where connected GPS tracking can support clearer vehicle and route visibility.",
  },
  {
    slug: "coimbatore", name: "Coimbatore", state: "Tamil Nadu", stateSlug: "tamil-nadu",
    areas: ["Peelamedu", "Singanallur", "Ganapathy", "Saravanampatti", "Sulur"], sectors: ["textile logistics", "manufacturing transport", "employee transportation", "regional distribution"], localContext: "Coimbatore's manufacturing, textile and regional distribution operations use busy urban and intercity routes where central fleet visibility can support daily coordination.",
  },
  {
    slug: "visakhapatnam", name: "Visakhapatnam", state: "Andhra Pradesh", stateSlug: "andhra-pradesh",
    areas: ["Gajuwaka", "Madhurawada", "Duvvada", "Parawada", "Anakapalle"], sectors: ["port-linked transport", "industrial logistics", "commercial distribution", "employee transportation"], localContext: "Visakhapatnam's port-linked, industrial and metropolitan routes create practical demand for centralized vehicle tracking and fleet-event visibility.",
  },
  {
    slug: "pune", name: "Pune", state: "Maharashtra", stateSlug: "maharashtra", areas: ["Hinjawadi", "Pimpri-Chinchwad", "Chakan", "Talegaon", "Hadapsar"], sectors: ["automotive logistics", "technology company fleets", "employee transportation", "industrial distribution"], localContext: "Pune's automotive, technology and industrial corridors connect dense urban routes with major manufacturing clusters where centralized vehicle visibility supports fleet coordination.",
  },
  {
    slug: "mumbai", name: "Mumbai", state: "Maharashtra", stateSlug: "maharashtra", areas: ["Andheri", "Navi Mumbai", "Thane", "Bhiwandi", "Panvel"], sectors: ["port-linked logistics", "last-mile delivery", "corporate fleets", "warehouse distribution"], localContext: "Mumbai's metropolitan, port, warehouse and last-mile corridors create demanding fleet operations where route and vehicle-event visibility can support daily control.",
  },
  {
    slug: "ahmedabad", name: "Ahmedabad", state: "Gujarat", stateSlug: "gujarat", areas: ["Sanand", "Naroda", "Changodar", "Vatva", "Sarkhej"], sectors: ["manufacturing logistics", "textile distribution", "commercial transport", "warehouse fleets"], localContext: "Ahmedabad connects industrial estates, manufacturing clusters and major distribution routes where connected GPS tracking can improve fleet and trip visibility.",
  },
  {
    slug: "delhi", name: "Delhi", state: "Delhi", stateSlug: "delhi", areas: ["Okhla", "Naraina", "Rohini", "Dwarka", "Narela"], sectors: ["urban delivery fleets", "commercial transport", "employee transportation", "warehouse distribution"], localContext: "Delhi's dense urban network and connections across the National Capital Region create complex commercial routes where centralized vehicle visibility supports fleet coordination.",
  },
  {
    slug: "gurugram", name: "Gurugram", state: "Haryana", stateSlug: "haryana", areas: ["Udyog Vihar", "Manesar", "Sohna Road", "Golf Course Road", "Cyber City"], sectors: ["corporate fleets", "employee transportation", "industrial logistics", "last-mile delivery"], localContext: "Gurugram connects corporate districts, industrial clusters and fast-growing delivery corridors where vehicle and route visibility can support daily fleet operations.",
  },
  {
    slug: "noida", name: "Noida", state: "Uttar Pradesh", stateSlug: "uttar-pradesh", areas: ["Noida Expressway", "Sector 62", "Sector 63", "Greater Noida", "Dadri"], sectors: ["technology company fleets", "e-commerce logistics", "employee transportation", "industrial distribution"], localContext: "Noida and Greater Noida combine technology, industrial, expressway and distribution corridors where connected tracking can improve fleet and trip visibility.",
  },
  {
    slug: "kolkata", name: "Kolkata", state: "West Bengal", stateSlug: "west-bengal",
    areas: ["B.B.D. Bagh and Esplanade", "Park Street", "Tollygunge", "Behala", "Jadavpur"],
    sectors: ["urban distribution", "commercial transport", "port-linked logistics", "regional fleet operations"],
    localContext: "Kolkata Municipal Corporation administers the city through 16 boroughs and 144 wards. For city fleets, plan separate depot, market, customer and service-stop records across central Kolkata, Tollygunge, Behala and Jadavpur rather than treating the wider metropolitan region as one municipal area.",
    planningNote: "Keep Kolkata municipal rounds distinct from longer West Bengal industrial-corridor journeys. The state's published corridor programme identifies routes such as Dankuni–Haldia and Dankuni–Kalyani, with separate nodes outside the Kolkata municipal boundary. Record the actual depot, ward or borough, loading point, receiving site and route leg for each vehicle; use cross-city or corridor handovers only when the fleet actually serves them. This guide does not imply NAVII GPS installation availability or a local office in every named area.",
  },
  {
    slug: "bhubaneswar", name: "Bhubaneswar", state: "Odisha", stateSlug: "odisha", areas: ["Mancheswar Industrial Estate", "Chandaka Industrial Estate", "Info Valley", "Infocity IT SEZ", "Khurda Industrial Estate"], sectors: ["industrial logistics", "commercial transport", "employee transportation", "regional distribution"], localContext: "Bhubaneswar is Odisha’s capital and a planned urban centre with activity in IT, higher education, advanced medical care and metal processing. For fleet planning, distinguish the city’s municipal operating area from the wider Khordha industrial belt: Mancheswar, Chandaka, Info Valley, Infocity and Khurda are useful named dispatch destinations, not claims of a NAVII branch or fitting point.", planningNote: "The Khordha district administration lists Mancheswar, Khurda and Chandaka industrial estates, Info Valley and Infocity among its industrial infrastructure. Treat Cuttack as a separate neighbouring-city dispatch destination, not a Bhubaneswar locality. Record the actual depot, industrial estate, route, scheduled handover and escalation contact for each vehicle; verify device/network suitability for the actual route before deployment.",
  },
  {
    slug: "patna", name: "Patna", state: "Bihar", stateSlug: "bihar", areas: ["Patliputra", "Danapur", "Phulwari Sharif", "Bihta", "Barh", "Fatuha"], sectors: ["regional logistics", "commercial transport", "school transportation", "last-mile delivery"], localContext: "Patna district has six subdivisions and 23 blocks, while Patna Metropolitan Area Authority planning identifies distinct urban and outer-area zones such as Patna Urban, Danapur, Bihta, Maner, Naubatpur and Fatuha. Fleet planning should follow the actual depot, operating block and route rather than treating the entire metropolitan region as one city zone.", planningNote: "District-boundary check: Hajipur is the headquarters of neighbouring Vaishali district, not a Patna locality. Include it only as a separate cross-district operating point when a fleet actually serves both sides. For dispatch planning, record each vehicle's depot, subdivision/block, route, scheduled stops and escalation process for stale location reports. This page does not imply a NAVII office, fitting availability or uninterrupted network coverage in every area.",
  },
  {
    slug: "ranchi", name: "Ranchi", state: "Jharkhand", stateSlug: "jharkhand", areas: ["Namkum Industrial Area", "Tupudana Industrial Area", "Tatisilwai Industrial Area", "Kokar Industrial Area", "Getalsud Industrial Area"], sectors: ["industrial logistics", "mining-related transport", "employee transportation", "regional distribution"], localContext: "Ranchi district combines the city’s administrative and service activity with named industrial estates at Namkum, Tupudana, Tatisilwai, Kokar and Getalsud. Fleet planning should distinguish industrial dispatch points from the wider district’s block-level routes rather than treating every destination as a city neighbourhood.", planningNote: "The Ranchi district administration lists two subdivisions and eighteen blocks; the JIADA master-plan directory identifies industrial areas including Namkum, Tupudana, Tatisilwai, Kokar and Getalsud. Record the depot, relevant block/circle, industrial estate, route and vehicle handover for each fleet. Nearby destinations outside Ranchi district should be recorded as separate district legs. This guide does not imply a NAVII office, installation availability or continuous network coverage.",
  },
  {
    slug: "guwahati", name: "Guwahati", state: "Assam", stateSlug: "assam", areas: ["Paltan Bazaar", "Beltola", "Lokhra", "Amingaon", "Jalukbari"], sectors: ["regional logistics", "commercial transport", "warehouse distribution", "intercity fleets"], localContext: "Guwahati is a major transport and distribution hub for Northeast India where connected vehicle tracking can support regional fleet visibility.",
  },
  {
    slug: "siliguri", name: "Siliguri", state: "West Bengal", stateSlug: "west-bengal", areas: ["Sevoke Road", "Matigara", "Sukna", "Fulbari", "Bagdogra"], sectors: ["regional logistics", "truck transport", "warehouse distribution", "intercity fleets"], localContext: "Siliguri connects North Bengal with Northeast India and nearby regional markets, making route and vehicle visibility useful for logistics and commercial fleets.",
  },
  {
    slug: "itanagar", name: "Itanagar", state: "Arunachal Pradesh", stateSlug: "arunachal-pradesh", areas: ["Itanagar", "Naharlagun", "Banderdewa", "Nirjuli", "Papum Pare"], sectors: ["regional logistics", "construction fleets", "institutional transport", "commercial vehicles"], localContext: "Itanagar and nearby routes connect the state capital with hilly and regional corridors where dependable vehicle visibility can support fleet coordination.",
  },
  {
    slug: "imphal", name: "Imphal", state: "Manipur", stateSlug: "manipur", areas: ["Imphal East", "Imphal West", "Thoubal", "Bishnupur", "Kakching"], sectors: ["regional goods transport", "institutional fleets", "passenger vehicles", "commercial transport"], localContext: "Imphal is a key urban and regional transport center where live tracking and trip visibility can support passenger, goods and institutional fleets.",
  },
  {
    slug: "shillong", name: "Shillong", state: "Meghalaya", stateSlug: "meghalaya", areas: ["Shillong", "Nongthymmai", "Laitumkhrah", "Mawlai", "Nongpoh"], sectors: ["hill-route transport", "tourism fleets", "regional distribution", "institutional vehicles"], localContext: "Shillong's hill routes and tourism-linked transport create practical fleet-management needs where vehicle location and route visibility can support daily operations.",
  },
  {
    slug: "aizawl", name: "Aizawl", state: "Mizoram", stateSlug: "mizoram", areas: ["Aizawl", "Kolasib", "Lunglei", "Sairang", "Champhai"], sectors: ["remote-route logistics", "passenger transport", "institutional vehicles", "commercial fleets"], localContext: "Aizawl connects remote and hilly routes where centralized vehicle visibility can help coordinate passenger, commercial and institutional transport operations.",
  },
  {
    slug: "dimapur", name: "Dimapur", state: "Nagaland", stateSlug: "nagaland", areas: ["Dimapur", "Chumoukedima", "Dhansiripar", "Medziphema", "Kuhuboto"], sectors: ["regional logistics", "commercial transport", "institutional fleets", "intercity distribution"], localContext: "Dimapur is a key commercial and transport center for Nagaland where connected tracking can support regional logistics, commercial vehicles and fleet coordination.",
  },
  {
    slug: "gangtok", name: "Gangtok", state: "Sikkim", stateSlug: "sikkim", areas: ["Gangtok", "Ranipool", "Tadong", "Deorali", "Pakyong"], sectors: ["hill-route transport", "tourism vehicles", "institutional fleets", "regional distribution"], localContext: "Gangtok's mountain routes and tourism transport require clear vehicle visibility across connected urban and regional journeys.",
  },
  {
    slug: "agartala", name: "Agartala", state: "Tripura", stateSlug: "tripura", areas: ["Agartala", "Jogendranagar", "Badharghat", "Dhaleswar", "Madhupur"], sectors: ["regional distribution", "institutional transport", "commercial vehicles", "passenger fleets"], localContext: "Agartala is a central commercial and transport hub in Tripura where GPS tracking can support regional distribution, passenger and institutional fleets.",
  },
  {
    slug: "dibrugarh", name: "Dibrugarh", state: "Assam", stateSlug: "assam", areas: ["Dibrugarh", "Mohanbari", "Chowkidinghee", "Duliajan", "Naharkatia"], sectors: ["tea logistics", "regional distribution", "commercial transport", "intercity fleets"], localContext: "Dibrugarh connects tea, energy and regional distribution routes in Upper Assam where centralized vehicle visibility can support fleet coordination.",
  },
  {
    slug: "silchar", name: "Silchar", state: "Assam", stateSlug: "assam", areas: ["Silchar", "Tarapur", "Malugram", "Sonai Road", "Udharbond"], sectors: ["regional logistics", "commercial transport", "warehouse distribution", "passenger fleets"], localContext: "Silchar serves Barak Valley transport and distribution routes where connected tracking can support commercial, passenger and regional fleets.",
  },
  {
    slug: "jorhat", name: "Jorhat", state: "Assam", stateSlug: "assam", areas: ["Jorhat", "Mariani", "Titabor", "Cinnamara", "Rowriah"], sectors: ["tea logistics", "regional distribution", "commercial transport", "intercity fleets"], localContext: "Jorhat's tea and regional transport corridors benefit from clear vehicle location, route history and fleet-event visibility.",
  },
  {
    slug: "tura", name: "Tura", state: "Meghalaya", stateSlug: "meghalaya", areas: ["Tura", "Rongram", "Dakopgre", "Chasingre", "Ampati"], sectors: ["hill-route transport", "tourism fleets", "regional distribution", "commercial vehicles"], localContext: "Tura connects western Meghalaya through hilly regional routes where vehicle tracking can support tourism, commercial and distribution fleets.",
  },
  {
    slug: "kohima", name: "Kohima", state: "Nagaland", stateSlug: "nagaland", areas: ["Kohima", "Sechü-Zubza", "Jakhama", "Tseminyu", "Chiephobozou"], sectors: ["regional logistics", "commercial transport", "institutional fleets", "passenger vehicles"], localContext: "Kohima's hilly regional routes create practical fleet-management needs where connected vehicle visibility supports transport coordination.",
  },
  {
    slug: "lunglei", name: "Lunglei", state: "Mizoram", stateSlug: "mizoram", areas: ["Lunglei", "Zobawk", "Hnahthial", "Bunghmun", "Tlabung"], sectors: ["remote-route logistics", "passenger transport", "institutional vehicles", "commercial fleets"], localContext: "Lunglei connects remote and hilly Mizoram routes where dependable vehicle visibility can support passenger, institutional and commercial transport.",
  },
  {
    slug: "namchi", name: "Namchi", state: "Sikkim", stateSlug: "sikkim", areas: ["Namchi", "Jorethang", "Samtse", "Ravangla", "Temi"], sectors: ["tourism vehicles", "hill-route transport", "institutional fleets", "regional distribution"], localContext: "Namchi and nearby southern Sikkim routes support tourism and regional transport where GPS tracking can improve vehicle and journey visibility.",
  },
  {
    slug: "udaipur", name: "Udaipur", state: "Tripura", stateSlug: "tripura", areas: ["Udaipur", "Matabari", "Amarpur", "Kakraban", "Melaghar"], sectors: ["regional distribution", "commercial transport", "institutional transport", "passenger fleets"], localContext: "Udaipur in Tripura connects regional commercial and passenger routes where centralized vehicle tracking can support fleet oversight.",
  },
];
