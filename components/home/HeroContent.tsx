import Link from "next/link";
import PremiumReveal from "./PremiumReveal";
import styles from "./premium-home.module.css";

export default function HeroContent() {
  return (
    <PremiumReveal className={styles.heroContent}>
      {/* Badge */}

      <div className={styles.eyebrow}>
        GPS TRACKING FOR VEHICLES & FLEETS
      </div>

      {/* Heading */}

      <h1 id="home-hero-title" className={styles.heroTitle}>
        <span className="block">Smart GPS Tracker</span>
        <span className={styles.titleAccent}>
          &amp; Tracking Solutions
        </span>
      </h1>

      {/* Description */}

      <p className={styles.heroDescription}>
        GPS tracking devices for cars and commercial fleets with live
        vehicle tracking, fleet management, AIS-140 GPS, dash cameras,
        fuel monitoring and connected IoT solutions across India.
      </p>

      {/* Buttons */}

      <div className={styles.heroActions}>

        <Link
          href="/products"
          className={styles.primaryButton}
        >
          Explore Products
        </Link>

        <Link
          href="/contact"
          aria-label="Book a free NAVII GPS product and software demo"
          className={styles.secondaryButton}
        >
          Book Demo
        </Link>

      </div>

      {/* Product and service categories */}
      {/* Badges */}

      <div className={styles.heroBadges}>

        <span >
          Vehicle GPS Tracking
        </span>

        <span >
          Fleet Management Software
        </span>

        <span >
          Dash Cameras
        </span>

        <span >
          Fuel Monitoring
        </span>

      </div>

    </PremiumReveal>
  );
}
