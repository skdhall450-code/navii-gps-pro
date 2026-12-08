export interface Product {
  id: number;
  slug: string;
  name: string;
  category: string;
  badge?: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  features: string[];
  featureDescriptions: string[];
  specifications: { label: string; value: string }[];
  brochure: string;
  whatsapp: string;
  priceInclusiveGstInr?: number;
  shippingNote?: string;
}

const salesWhatsApp = "917717394007";

export const products: Product[] = [
  {
    id: 1,
    slug: "g17-gps-tracker",
    name: "G17 GPS Tracker for Cars & Commercial Vehicles",
    category: "Vehicle GPS",
    badge: "GT06 COMPATIBLE",
    shortDescription: "G17 vehicle GPS tracker for cars, trucks, buses and commercial fleets with real-time location, ignition monitoring, route history, geofencing and fleet alerts.",
    description: "The G17 GPS Tracker is a wired vehicle tracking device for cars, trucks, buses and commercial vehicles. Designed for real-time vehicle tracking and fleet monitoring, it supports GT06-compatible communication, ignition status monitoring, route history and trip playback, geofencing, overspeed alerts, and monitoring through the NAVII GPS web and mobile platform.",
    image: "/assets/products/g17/main.png", gallery: ["/assets/products/g17/main.png", "/assets/products/g17/1.png", "/assets/products/g17/2.png", "/assets/products/g17/3.png"],
    features: ["Real-Time Vehicle GPS Tracking", "GT06-Compatible Communication", "Ignition Status Monitoring", "Route History and Trip Playback", "Geofence and Overspeed Alerts", "NAVII GPS Mobile and Web Platform"],
    featureDescriptions: ["Monitor the latest reported GNSS location of cars and commercial vehicles through the NAVII GPS tracking platform.", "Designed to communicate with GPS tracking platforms that support the GT06 protocol family.", "Use configured ignition input data to distinguish vehicle-on and vehicle-off activity for operational monitoring.", "Review recorded journeys, trip playback and route history for supported vehicle tracking deployments.", "Configure geofence boundaries and overspeed alerts according to vehicle and fleet monitoring requirements.", "Monitor supported vehicles from the NAVII GPS web dashboard and mobile application for convenient fleet visibility."],
    specifications: [{ label: "Protocol", value: "GT06 compatible" }, { label: "Installation", value: "Wired vehicle installation" }, { label: "Tracking", value: "Real-time GNSS vehicle location" }, { label: "Application", value: "Cars, trucks, buses and commercial fleets" }, { label: "Platform", value: "NAVII GPS web and mobile tracking platform" }],
    brochure: "", whatsapp: salesWhatsApp,
  },
  {
    id: 2,
    slug: "gs900-4g-gps-tracker",
    name: "GS900 4G GPS Tracker",
    category: "Vehicle GPS",
    badge: "4G CONNECTIVITY",
    shortDescription: "4G vehicle tracking solution for live monitoring, fleet history and configurable alerts.",
    description: "The GS900 4G GPS Tracker is intended for connected vehicle and fleet monitoring. Available functions depend on the selected hardware configuration, installation and network coverage.",
    image: "/assets/products/gs900/main.png", gallery: ["/assets/products/gs900/main.png", "/assets/products/gs900/1.png", "/assets/products/gs900/2.png", "/assets/products/gs900/3.png"],
    features: ["4G Mobile Connectivity", "Real-Time Vehicle Tracking", "Ignition Status Monitoring", "Route History and Playback", "Geofence and Fleet Alerts", "Mobile and Web Platform"],
    featureDescriptions: ["Uses a supported 4G mobile network for connected tracking and data communication.", "Display the vehicle's latest reported location for day-to-day fleet monitoring.", "Track configured ignition-state changes to support trip and activity visibility.", "Review previous journeys and movement history retained by the tracking platform.", "Set operational geofences and vehicle alerts based on the deployed configuration.", "Access supported fleet information from NAVII GPS web and mobile interfaces."],
    specifications: [{ label: "Network", value: "4G mobile network" }, { label: "Installation", value: "Wired vehicle installation" }, { label: "Tracking", value: "Real-time GNSS location" }, { label: "Application", value: "Vehicle and fleet monitoring" }, { label: "Features", value: "Configuration dependent" }],
    brochure: "", whatsapp: salesWhatsApp,
  },
  {
    id: 3,
    slug: "bt50-vehicle-gps-tracker",
    name: "BT50 Vehicle GPS Tracker",
    category: "Vehicle GPS",
    badge: "9V-90V INPUT",
    shortDescription: "Wide-voltage wired GPS tracker designed for vehicle location and operational monitoring.",
    description: "The BT50 is a wired vehicle GPS tracker with a 9V-90V input range shown on the device label. Tracking functions and platform integration depend on the final device protocol and deployment configuration.",
    image: "/assets/products/bt50/main.png", gallery: ["/assets/products/bt50/main.png", "/assets/products/bt50/1.png", "/assets/products/bt50/2.png", "/assets/products/bt50/3.png"],
    features: ["Real-Time Vehicle Location", "Wide Voltage Input", "Wired Vehicle Installation", "Route History Support", "Geofence and Fleet Alerts", "Web and Mobile Monitoring"],
    featureDescriptions: ["Monitor the vehicle's latest reported position through a compatible tracking platform.", "Supports the 9V-90V input range stated for the BT50 hardware configuration.", "Designed for a fixed wired installation completed by a suitable vehicle technician.", "Review journey history when the selected protocol and platform configuration support it.", "Configure boundary and fleet alerts according to the validated device integration.", "View supported tracking information through web and mobile monitoring tools."],
    specifications: [{ label: "Model", value: "BT50" }, { label: "Input Voltage", value: "9V-90V" }, { label: "Installation", value: "Wired vehicle installation" }, { label: "Application", value: "Vehicle tracking" }, { label: "Integration", value: "Subject to protocol validation" }],
    brochure: "", whatsapp: salesWhatsApp,
  },
  {
    id: 4,
    slug: "ev02-gps-tracker",
    name: "EV02 GPS Tracker",
    category: "Vehicle GPS",
    shortDescription: "Vehicle GPS tracking device for location monitoring, route history and fleet visibility.",
    description: "The EV02 GPS Tracker is suitable for vehicle and fleet tracking deployments. Supported functions depend on the selected device configuration, installation and integration requirements.",
    image: "/assets/products/EV02.png", gallery: ["/assets/products/EV02.png"],
    features: ["Real-Time Location Monitoring", "Route History and Playback", "Vehicle Status Visibility", "Geofence Alert Support", "Fleet Monitoring Dashboard", "Web and Mobile Access"],
    featureDescriptions: ["View the latest location reported by the installed EV02 tracking device.", "Review available journey and route records for operational visibility.", "Check supported vehicle-state information based on wiring and configuration.", "Receive boundary-related alerts when geofences are enabled for the deployment.", "Manage supported vehicles and tracking information from a central fleet dashboard.", "Access configured tracking functions through NAVII GPS web and mobile applications."],
    specifications: [{ label: "Application", value: "Vehicle and fleet tracking" }, { label: "Tracking", value: "GNSS location monitoring" }, { label: "Installation", value: "Vehicle specific" }, { label: "Alerts", value: "Configuration dependent" }, { label: "Integration", value: "Subject to protocol validation" }],
    brochure: "", whatsapp: salesWhatsApp,
  },
  {
    id: 5,
    slug: "ai-dash-camera",
    name: "AI Dash Camera for Vehicles & Fleets",
    category: "AI Dashcam",
    badge: "VIDEO TELEMATICS",
    shortDescription: "AI dash camera for vehicles and commercial fleets with journey video recording, event review, driver safety workflows and connected fleet visibility.",
    description: "The NAVII AI Dash Camera is a connected vehicle dash camera solution for fleet video telematics, journey recording, event review and driver safety workflows. It is designed for cars, trucks and commercial fleets where video and vehicle context can support operational monitoring. Camera channels, storage, connectivity and AI functions depend on the selected model and deployment configuration.",
    image: "/assets/products/dashcam/main.png", gallery: ["/assets/products/dashcam/main.png", "/assets/products/dashcam/1.png", "/assets/products/dashcam/2.png", "/assets/products/dashcam/3.png"],
    features: ["AI Dash Camera for Vehicles", "Journey Video Recording", "Event-Based Video Review", "Location-Linked Fleet Visibility", "Driver Safety Workflows", "Remote Monitoring Support"],
    featureDescriptions: ["Use a connected AI dash camera for vehicle and commercial fleet video monitoring according to the selected model.", "Record journey footage according to the selected camera, channel and storage setup.", "Review available video associated with configured driving or vehicle events.", "Connect supported footage and vehicle-location context within a fleet monitoring workflow.", "Use configured camera functions to support driver coaching, incident review and safety workflows.", "Access supported camera information remotely when network connectivity is available."],
    specifications: [{ label: "Application", value: "Vehicle and fleet video telematics" }, { label: "Camera Channels", value: "Model dependent" }, { label: "Storage", value: "Configuration dependent" }, { label: "Connectivity", value: "Model and network dependent" }, { label: "AI Functions", value: "Selected configuration dependent" }],
    brochure: "", whatsapp: salesWhatsApp,
  },
  {
    id: 8,
    slug: "d6-dash-dual-dash-camera",
    name: "D6 DASH Full HD Dual Dash Camera",
    category: "Dual Dash Camera",
    badge: "FRONT + REAR RECORDING",
    shortDescription: "NAVII GPS D6 DASH dual dash camera with 1080P Full HD video, 12MP image resolution, a 2.4-inch LCD, 170° front lens, WDR and IR LED night vision, G-sensor file protection and loop recording.",
    description: "The NAVII GPS D6 DASH is a front-and-rear car dashboard camera for recording journeys and preserving important driving footage. The source product specification lists 1080P Full HD video, 12MP image resolution, a 2.4-inch LCD screen, a 170° front wide-angle lens, an f/1.8 aperture with WDR and IR LED night vision, built-in G-sensor footage locking, seamless loop recording and motion detection. The included suction mount attaches to the windshield. The camera is described as starting recording when the vehicle is ignited and saving footage when the engine is switched off. Rear-camera resolution and memory-card inclusion are not specified in the source listing and should be confirmed before ordering.",
    image: "https://ausha.co.in/cdn/shop/files/B_a2a19fb0-2522-41b9-8cb7-cd6865cb9cd6_medium.jpg?v=1704884908",
    gallery: [
      "https://ausha.co.in/cdn/shop/files/B_a2a19fb0-2522-41b9-8cb7-cd6865cb9cd6_medium.jpg?v=1704884908",
      "https://ausha.co.in/cdn/shop/files/1_263780d5-de75-45ce-bac4-ceae148c1886_medium.jpg?v=1704884908",
      "https://ausha.co.in/cdn/shop/files/2_9430e200-5a28-4254-9e54-324ee28a9047_medium.jpg?v=1704884908",
      "https://ausha.co.in/cdn/shop/files/3_3fb9f7a0-cb14-45f0-9556-d538e37ab5a5_medium.jpg?v=1704884908",
    ],
    features: [
      "1080P Full HD Video Recording",
      "12MP Image Resolution",
      "2.4-Inch LCD Display",
      "170° Front Wide-Angle Lens",
      "WDR + IR LED Night Vision",
      "G-Sensor Footage Protection",
      "Seamless Loop Recording",
      "Motion Detection",
    ],
    featureDescriptions: [
      "Record driving footage at the 1080P Full HD video resolution listed for the D6 DASH.",
      "The product listing specifies 12MP image resolution for clearer captured images.",
      "Review camera footage on the integrated 2.4-inch LCD screen.",
      "The front camera uses a 170° wide-angle lens to cover a broad view ahead of the vehicle.",
      "An f/1.8 large-aperture sensor, WDR and IR LED night-vision features are listed for low-light recording.",
      "The built-in G-sensor can detect a sudden shake or collision and lock the related footage against loop overwrite.",
      "Loop recording automatically replaces older unlocked footage when storage is full.",
      "Motion detection can trigger recording when movement is detected in front of the camera; the source recommends disabling it during normal continuous use.",
    ],
    specifications: [
      { label: "Model / SKU", value: "D6 DASH" },
      { label: "Camera Setup", value: "Front + rear dual camera" },
      { label: "Video Resolution", value: "1080P Full HD" },
      { label: "Image Resolution", value: "12MP" },
      { label: "Display", value: "2.4-inch LCD" },
      { label: "Front Lens Angle", value: "170° wide angle" },
      { label: "Low-Light Recording", value: "f/1.8 aperture, WDR and IR LED night vision" },
      { label: "G-Sensor", value: "Automatic event footage lock" },
      { label: "Recording", value: "Seamless loop recording" },
      { label: "Additional Function", value: "Motion detection" },
      { label: "Mounting", value: "Windshield suction mount" },
      { label: "Vehicle Operation", value: "Starts recording on ignition; saves footage when engine is switched off" },
    ],
    brochure: "",
    whatsapp: salesWhatsApp,
    priceInclusiveGstInr: 3800,
    shippingNote: "₹3,800 includes product GST. Shipping and handling are extra; the current shop calculation adds ₹250 + GST. Confirm availability and delivery charge with NAVII GPS before ordering.",
  },
  {
    id: 6,
    slug: "fuel-monitoring-sensor",
    name: "Fuel Monitoring Sensor",
    category: "Fuel Sensor",
    shortDescription: "Fuel monitoring solution for level visibility, refill events, usage reports and theft alerts.",
    description: "The NAVII Fuel Monitoring Sensor is intended for fleet fuel visibility and reporting. Installation, calibration and accuracy depend on the vehicle, tank and selected sensor configuration.",
    image: "/assets/products/FuelSensor.png", gallery: ["/assets/products/FuelSensor.png"],
    features: ["Fuel Level Monitoring", "Refill Event Visibility", "Fuel Theft Alert Support", "Usage and Consumption Reports", "Vehicle Tracking Integration", "Configurable Fleet Dashboard"],
    featureDescriptions: ["View calibrated fuel-level information for a compatible vehicle or tank installation.", "Identify reported increases in fuel level that may correspond with refill activity.", "Configure alerts for selected fuel-level changes and investigate unusual events.", "Review fuel usage, refill and event data through available fleet reports.", "Connect the calibrated sensor to a compatible GPS device and tracking platform.", "Display available fuel information in dashboards configured for fleet operations."],
    specifications: [{ label: "Monitoring", value: "Fuel level and events" }, { label: "Installation", value: "Vehicle and tank specific" }, { label: "Calibration", value: "Required during installation" }, { label: "Integration", value: "Compatible GPS platform required" }, { label: "Reports", value: "Usage, refill and event reports" }],
    brochure: "", whatsapp: salesWhatsApp,
  },
  {
    id: 7,
    slug: "smart-e-lock",
    name: "Smart E-Lock",
    category: "IoT Solutions",
    badge: "CARGO SECURITY",
    shortDescription: "Connected electronic lock solution for cargo security, access history and tamper monitoring.",
    description: "The NAVII Smart E-Lock is designed for cargo, logistics and controlled-access workflows. Connectivity, lock control and alert functions depend on the selected hardware and integration configuration.",
    image: "/assets/products/SmartELock.png", gallery: ["/assets/products/SmartELock.png"],
    features: ["Electronic Lock Workflow", "Tamper Status Monitoring", "Access History Support", "Location Association", "Configurable Security Alerts", "Logistics Platform Integration"],
    featureDescriptions: ["Support authorized locking and unlocking processes for configured cargo workflows.", "Monitor available lock and tamper-status data reported by the selected hardware.", "Review supported access events retained by the connected security workflow.", "Associate available lock activity with location data from the integrated platform.", "Configure security notifications according to hardware capabilities and deployment needs.", "Connect supported lock data with an approved cargo or logistics platform setup."],
    specifications: [{ label: "Application", value: "Cargo and logistics security" }, { label: "Control", value: "Authorized workflow dependent" }, { label: "Monitoring", value: "Lock and tamper status" }, { label: "Connectivity", value: "Configuration dependent" }, { label: "Integration", value: "Subject to deployment validation" }],
    brochure: "", whatsapp: salesWhatsApp,
  },
];
