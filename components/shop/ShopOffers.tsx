import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Package } from "lucide-react";
import { formatInrPaise } from "@/lib/product-pricing";
import { getShopEnquiryUrl, getShopOfferPrice, shopOffers, SHOP_GST_PERCENT } from "@/lib/shop-offers";
import styles from "./shop-offers.module.css";

export default function ShopOffers() {
  return (
    <section id="device-offers" className={styles.section} aria-labelledby="device-offers-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>THE NAVII COLLECTION</p>
            <h2 id="device-offers-title">Your device. Clear pricing.</h2>
          </div>
          <p>Choose your model below. Device prices are shown separately from applicable GST. SIM, GPS software/platform, shipping/handling and installation are extra charges, quoted separately after order requirements are confirmed.</p>
        </div>
        <div className={styles.grid}>
          {shopOffers.map((offer) => (
            <article key={offer.id} id={offer.id} data-offer={offer.id} className={styles.card}>
              <div className={styles.stage}>
                {offer.image ? (
                  <Image src={offer.image} alt={offer.name + " device"} width={440} height={330} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 33vw" className={styles.image} />
                ) : (
                  <div className={styles.placeholder}>
                    <Package aria-hidden="true" size={36} strokeWidth={1.25} />
                    <strong>{offer.name}</strong>
                    <span>Product photo coming soon</span>
                  </div>
                )}
                <span className={styles.tag}>{offer.category}</span>
              </div>
              <div className={styles.body}>
                <div className={styles.titleRow}>
                  <h3>{offer.name}</h3>
                  {offer.productHref && <Link href={offer.productHref} aria-label={"View " + offer.name + " specifications"} className={styles.details}><ArrowUpRight size={20} /></Link>}
                </div>
                {offer.mrpInr !== undefined && <p className={styles.mrp}>MRP <strong>{formatInrPaise(offer.mrpInr * 100)}</strong></p>}
                <div className={styles.variants}>
                  {offer.variants.map((variant) => {
                    const price = getShopOfferPrice(variant.baseInr);
                    return (
                      <div key={variant.id} data-variant={variant.id} className={styles.variant}>
                        <p className={styles.variantLabel}>{variant.label}</p>
                        <p className={styles.price}>{formatInrPaise(price.basePaise)}<span>+ {SHOP_GST_PERCENT}% GST</span></p>
                        <dl className={styles.breakdown}>
                          <div><dt>Device GST ({SHOP_GST_PERCENT}%)</dt><dd>{formatInrPaise(price.gstPaise)}</dd></div>
                        </dl>
                        <p className="mt-3 text-xs leading-6 text-slate-300">SIM, GPS software/platform, shipping/handling and installation are extra. Final charges will be quoted separately.</p>
                        <a href={getShopEnquiryUrl(offer, variant)} target="_blank" rel="noopener noreferrer" className={styles.enquire} aria-label={"Enquire about " + offer.name + ", " + variant.label}><MessageCircle size={17} aria-hidden="true" /> Enquire on WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.note}>
          <Package size={22} aria-hidden="true" />
          <p>Device prices exclude applicable GST. SIM, GPS software/platform, shipping/handling and installation are additional charges, separate from the device price. No estimated combined total or final payable is displayed because these extra charges depend on the confirmed order requirements. Please request a current quotation before payment.</p>
        </div>
      </div>
    </section>
  );
}
