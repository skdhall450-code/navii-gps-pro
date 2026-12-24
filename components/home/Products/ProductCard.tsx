import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { products } from "./productsData";
import styles from "@/components/products/product-showcase.module.css";

export default function ProductCard({ product, index }: { product: (typeof products)[number]; index: number }) {
  return <article className={styles.card}>
    <div className={styles.stage}>
      <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      {product.image ? <Image src={product.image} alt={product.title} width={420} height={420} sizes="(max-width: 639px) 90vw, (max-width: 1279px) 45vw, 390px" /> : <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-50 to-blue-50 text-slate-500"><Package size={42} strokeWidth={1.3} aria-hidden="true" /><span className="text-sm font-semibold tracking-wide">{product.title}</span><span className="text-xs">Product image available on request</span></div>}
    </div>
    <div className={styles.body}>
      <span className={styles.category}>NAVII GPS COLLECTION</span>
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.description}>{product.description}</p>
      <ul className={styles.features}>{product.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
      <div className={styles.actions}><Link href={product.href} className={`${styles.primary} ${styles.full}`}>Learn More <ArrowRight size={16} aria-hidden="true" /></Link></div>
    </div>
  </article>;
}
