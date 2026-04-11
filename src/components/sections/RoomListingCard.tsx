"use client";

import { useState } from "react";
import {
  Wifi,
  Tv,
  Wind,
  ShowerHead,
  BedDouble,
  BedSingle,
  Users,
  Star,
  Coffee,
  Refrigerator,
  CheckCircle2,
} from "lucide-react";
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
  size: number; // m²
  highlights: string[];
}

const amenityConfig: Record<AmenityKey, { icon: React.ReactNode; label: string }> = {
  wifi: { icon: <Wifi size={16} />, label: "WiFi" },
  tv: { icon: <Tv size={16} />, label: "Smart TV" },
  ac: { icon: <Wind size={16} />, label: "A/C" },
  shower: { icon: <ShowerHead size={16} />, label: "Baño privado" },
  coffee: { icon: <Coffee size={16} />, label: "Cafetera" },
  fridge: { icon: <Refrigerator size={16} />, label: "Nevera" },
  breakfast: { icon: <CheckCircle2 size={16} />, label: "Desayuno" },
};

const bedIcons: Record<BedType, React.ReactNode> = {
  queen: <BedDouble size={16} />,
  king: <BedDouble size={16} />,
  "king-suite": <BedDouble size={16} />,
  single: <BedSingle size={16} />,
  twin: <BedSingle size={16} />,
};

const categoryColors: Record<string, string> = {
  individual: styles.badgeIndividual,
  deluxe: styles.badgeDeluxe,
  suite: styles.badgeSuite,
  familiar: styles.badgeFamiliar,
};

export default function RoomListingCard({ room }: { room: RoomListing }) {
  const [imgIdx, setImgIdx] = useState(0);

  return (
    <article className={styles.card}>
      {/* ── Image ── */}
      <div className={styles.imageWrapper}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={room.images[imgIdx]}
          alt={room.name}
          className={styles.image}
        />
        {/* Category badge */}
        <span className={`${styles.badge} ${categoryColors[room.category]}`}>
          {room.badge}
        </span>
        {/* Size chip */}
        <span className={styles.sizeChip}>{room.size} m²</span>
        {/* Dot pagination */}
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
        {/* Header row */}
        <div className={styles.bodyHeader}>
          <h3 className={styles.name}>{room.name}</h3>
          <div className={styles.rating}>
            <Star size={14} className={styles.star} />
            <span className={styles.ratingValue}>{room.rating}</span>
            <span className={styles.ratingCount}>({room.reviewCount})</span>
          </div>
        </div>

        {/* Capacity + bed */}
        <div className={styles.meta}>
          <span className={styles.metaItem}>
            <Users size={14} />
            {room.capacity} {room.capacity === 1 ? "persona" : "personas"}
          </span>
          <span className={styles.metaDot} />
          <span className={styles.metaItem}>
            {bedIcons[room.bedType]}
            {room.bedLabel}
          </span>
        </div>

        {/* Description */}
        <p className={styles.description}>{room.description}</p>

        {/* Amenities */}
        <div className={styles.amenities}>
          {room.amenities.map((key) => (
            <span key={key} className={styles.amenity}>
              {amenityConfig[key].icon}
              {amenityConfig[key].label}
            </span>
          ))}
        </div>

        {/* Highlights */}
        <ul className={styles.highlights}>
          {room.highlights.map((h) => (
            <li key={h} className={styles.highlight}>
              <CheckCircle2 size={13} className={styles.highlightIcon} />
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
