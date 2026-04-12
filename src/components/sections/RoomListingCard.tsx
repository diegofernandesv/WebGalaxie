"use client";

import { useState } from "react";
import styles from "./RoomListingCard.module.css";
import Button from "../ui/Button";

export type BedType = "queen" | "king" | "single" | "twin" | "king-suite";

export type AmenityKey =
  | "wifi"
  | "tv"
  | "ac"
  | "shower"
  | "coffee"
  | "fridge"
  | "breakfast";

export interface RoomListing {
  id: number;
  name: string;
  category: "individual" | "deluxe" | "suite" | "familiar";
  categoryLabel: string;
  badge: string;
  capacity: number;
  bedType: BedType;
  bedLabel: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  description: string;
  amenities: AmenityKey[];
  images: string[];
  size: number;
  highlights: string[];
}

const amenityConfig: Record<AmenityKey, { icon: string; label: string }> = {
  wifi:      { icon: "wifi",             label: "WiFi" },
  tv:        { icon: "tv",               label: "Smart TV" },
  ac:        { icon: "mode_fan",         label: "A/C" },
  shower:    { icon: "shower",           label: "Baño privado" },
  coffee:    { icon: "coffee_maker",     label: "Cafetera" },
  fridge:    { icon: "kitchen",          label: "Nevera" },
  breakfast: { icon: "restaurant",       label: "Desayuno" },
};

const bedIcons: Record<BedType, string> = {
  queen:      "bed",
  king:       "bed",
  "king-suite": "bed",
  single:     "single_bed",
  twin:       "single_bed",
};

const categoryColors: Record<string, string> = {
  individual: styles.badgeIndividual,
  deluxe:     styles.badgeDeluxe,
  suite:      styles.badgeSuite,
  familiar:   styles.badgeFamiliar,
};

export default function RoomListingCard({ room }: { room: RoomListing }) {
  const [imgIdx, setImgIdx] = useState(0);

  return (
    <article className={styles.card}>
      {/* ── Image ── */}
      <div className={styles.imageWrapper}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={room.images[imgIdx]} alt={room.name} className={styles.image} />

        <span className={`${styles.badge} ${categoryColors[room.category]}`}>
          {room.badge}
        </span>

        <span className={styles.sizeChip}>{room.size} m²</span>

        {room.images.length > 1 && (
          <div className={styles.dots}>
            {room.images.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${i === imgIdx ? styles.dotActive : ""}`}
                onClick={() => setImgIdx(i)}
                aria-label={`Foto ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Body ── */}
      <div className={styles.body}>
        <div className={styles.bodyHeader}>
          <h3 className={styles.name}>{room.name}</h3>
          <div className={styles.rating}>
            <span className={`ms ${styles.star}`}>star</span>
            <span className={styles.ratingValue}>{room.rating}</span>
            <span className={styles.ratingCount}>({room.reviewCount})</span>
          </div>
        </div>

        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <span className={`ms ${styles.metaIcon}`}>person</span>
            {room.capacity} {room.capacity === 1 ? "persona" : "personas"}
          </span>
          <span className={styles.metaDot} />
          <span className={styles.metaItem}>
            <span className={`ms ${styles.metaIcon}`}>{bedIcons[room.bedType]}</span>
            {room.bedLabel}
          </span>
        </div>

        <p className={styles.description}>{room.description}</p>

        <div className={styles.amenities}>
          {room.amenities.map((key) => (
            <span key={key} className={styles.amenity}>
              <span className={`ms ${styles.amenityIcon}`}>{amenityConfig[key].icon}</span>
              {amenityConfig[key].label}
            </span>
          ))}
        </div>

        <ul className={styles.highlights}>
          {room.highlights.map((h) => (
            <li key={h} className={styles.highlight}>
              <span className={`ms ${styles.highlightIcon}`}>check_circle</span>
              {h}
            </li>
          ))}
        </ul>
      </div>

      {/* ── Footer ── */}
      <div className={styles.footer}>
        <div className={styles.priceBlock}>
          <span className={styles.price}>${room.pricePerNight} USD</span>
          <span className={styles.priceLabel}>/ noche</span>
        </div>
        <Button href="#contacto" variant="dark" size="sm">
          Reservar
        </Button>
      </div>
    </article>
  );
}
