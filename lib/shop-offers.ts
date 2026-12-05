/** Owner-supplied device offers. Device prices exclude applicable GST and all service/logistics charges. */
export type ShopOffer = {
  id: string; name: string; category: string; mrpInr?: number; image?: string; productHref?: string;
  variants: { id: string; label: string; baseInr: number }[];
};
export const shopOffers: ShopOffer[] = [
  { id: "g17", name: "G17 GPS", category: "GPS device", mrpInr: 2500, image: "/assets/products/g17/main.png", productHref: "/products/g17-gps-tracker", variants: [{ id: "device", label: "Device price", baseInr: 1200 }] },
  { id: "bt50", name: "BT-50 GPS", category: "GPS device", mrpInr: 3000, image: "/assets/products/bt50/main.png", productHref: "/products/bt50-vehicle-gps-tracker", variants: [{ id: "device", label: "Device price", baseInr: 1200 }] },
  { id: "gx03", name: "GX03 GPS", category: "GPS device", mrpInr: 3500, productHref: "/products/gx03-gps-tracker", variants: [{ id: "device", label: "Device price", baseInr: 1500 }] },
  { id: "gs900", name: "GS900 GPS", category: "GPS device", mrpInr: 3500, image: "/assets/products/gs900/main.png", productHref: "/products/gs900-4g-gps-tracker", variants: [{ id: "device", label: "Device price", baseInr: 1500 }] },
  { id: "s15", name: "S-15 Magnetic GPS", category: "Wireless GPS", mrpInr: 5600, productHref: "/products/s15-wireless-magnetic-gps-tracker", variants: [{ id: "device", label: "Device price", baseInr: 3000 }] },
  { id: "obd", name: "OBD GPS", category: "GPS device", mrpInr: 3000, variants: [{ id: "device", label: "Device price", baseInr: 2000 }] },
  { id: "non-ai-dashcam", name: "NAVII Non-AI Dash Cam", category: "Non-AI dash cam", mrpInr: 8500, variants: [{ id: "device", label: "Device price", baseInr: 5000 }] },
  { id: "ai-dashcam", name: "NAVII AI Dash Cam", category: "AI dash cam", mrpInr: 9500, variants: [{ id: "device", label: "Device price", baseInr: 7000 }] },
  { id: "ais140", name: "AIS 140", category: "Validity options", variants: [{ id: "one-year", label: "1-year validity", baseInr: 5000 }, { id: "two-years", label: "2-year validity", baseInr: 6500 }] },
];
export const SHOP_GST_PERCENT = 18;
export const SHOP_EXTRA_CHARGES = {
  airtelSim12MonthsInr: 540,
  softwarePlatform12MonthsInr: 150,
  shippingHandlingInr: 250,
} as const;
export const SHOP_WHATSAPP = "917717394007";
export function getShopOfferPrice(baseInr: number) {
  const basePaise = Math.round(baseInr * 100);
  if (!Number.isFinite(baseInr) || baseInr < 0 || !Number.isSafeInteger(basePaise)) throw new RangeError("Invalid device price.");
  const gstPaise = Math.round(basePaise * SHOP_GST_PERCENT / 100);
  const totalPaise = basePaise + gstPaise;
  if (!Number.isSafeInteger(totalPaise)) throw new RangeError("Price exceeds supported precision.");
  return { basePaise, gstPaise, totalPaise };
}
export function getShopEnquiryUrl(offer: ShopOffer, variant: ShopOffer["variants"][number]) {
  const price = getShopOfferPrice(variant.baseInr);
  const money = (paise: number) => "INR " + (paise / 100).toFixed(2);
  const trackerExtras = ["g17", "bt50", "gx03", "gs900", "s15", "obd", "ais140"].includes(offer.id)
    ? ". Reference extras before GST (separate from device price): Airtel IoT SIM, 12 months " + money(SHOP_EXTRA_CHARGES.airtelSim12MonthsInr * 100) + " + GST " + money(Math.round(SHOP_EXTRA_CHARGES.airtelSim12MonthsInr * 100 * SHOP_GST_PERCENT / 100)) + "; NAVII GPS software/platform, 12 months " + money(SHOP_EXTRA_CHARGES.softwarePlatform12MonthsInr * 100) + " + GST " + money(Math.round(SHOP_EXTRA_CHARGES.softwarePlatform12MonthsInr * 100 * SHOP_GST_PERCENT / 100)) + "; shipping/handling " + money(SHOP_EXTRA_CHARGES.shippingHandlingInr * 100) + " + GST " + money(Math.round(SHOP_EXTRA_CHARGES.shippingHandlingInr * 100 * SHOP_GST_PERCENT / 100)) + ". Installation is quoted separately."
    : ". Shipping/handling and installation are additional charges; confirm the separate quotation before ordering.";
  const message = "Hello NAVII GPS, I am interested in " + offer.name + " (" + variant.label + "). Device price (excluding GST): " + money(price.basePaise) + ". Applicable device GST at " + SHOP_GST_PERCENT + "%: " + money(price.gstPaise) + trackerExtras + " Please confirm current charges, availability, service/validity inclusions and final order details. No payment has been made.";
  return "https://wa.me/" + SHOP_WHATSAPP + "?text=" + encodeURIComponent(message);
}
