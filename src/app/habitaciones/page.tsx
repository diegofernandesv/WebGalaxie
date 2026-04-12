"use client";

import { useState, useEffect, useRef } from "react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import RoomListingCard, { type RoomListing } from "@/components/sections/RoomListingCard";
import styles from "./page.module.css";
import { gsap } from "@/lib/gsap";

/* ── Images ── */
const imgRoom     = "/assets/0911218bbbef7f5855e17e91812b9d47353f403a.png";
const imgCity     = "/assets/76c49e855ee34bdc160afed583a1c465938a48ee.png";
const imgExterior = "/assets/33b2b3f33c5fb6f8d98a45769bd795bf57447af7.png";
const imgUrban    = "/assets/18b1da5f9641a96e57f1e2b33ae322c237bd782f.png";

/* ── Room data ── */
const rooms: RoomListing[] = [
  {
    id: 1,
    name: "Habitación Individual Estándar",
    category: "individual",
    categoryLabel: "Individual",
    badge: "Individual",
    capacity: 1,
    bedType: "single",
    bedLabel: "Cama individual",
    pricePerNight: 45,
    rating: 4.6,
    reviewCount: 38,
    size: 18,
    description:
      "Habitación cómoda y funcional, ideal para viajeros solos en visita de negocios o turismo. Ambiente tranquilo con todos los servicios esenciales.",
    amenities: ["wifi", "tv", "ac", "shower"],
    highlights: ["Agua potable de ozono incluida", "Servicio 24h"],
    images: [imgRoom, imgCity],
  },
  {
    id: 2,
    name: "Deluxe Queen",
    category: "deluxe",
    categoryLabel: "Deluxe",
    badge: "Deluxe",
    capacity: 2,
    bedType: "queen",
    bedLabel: "Cama queen",
    pricePerNight: 70,
    rating: 4.8,
    reviewCount: 112,
    size: 28,
    description:
      "Habitación matrimonial con cama Queen convertible en dos camas individuales. Baño privado, TV 43\" y nevera. La opción más popular del hotel.",
    amenities: ["wifi", "tv", "ac", "shower", "fridge"],
    highlights: ["Cama convertible en 2 individuales", "WiFi de alta velocidad"],
    images: [imgRoom, imgExterior, imgCity],
  },
  {
    id: 3,
    name: "Deluxe King",
    category: "deluxe",
    categoryLabel: "Deluxe",
    badge: "Deluxe",
    capacity: 2,
    bedType: "king",
    bedLabel: "Cama king",
    pricePerNight: 85,
    rating: 4.9,
    reviewCount: 76,
    size: 32,
    description:
      "Nuestra habitación Deluxe con cama King ofrece mayor espacio y comodidad. Perfecta para parejas que buscan una estadía más lujosa.",
    amenities: ["wifi", "tv", "ac", "shower", "fridge", "coffee"],
    highlights: ["Cama king size premium", "Cafetera Nespresso"],
    images: [imgExterior, imgRoom],
  },
  {
    id: 4,
    name: "Habitación Triple",
    category: "familiar",
    categoryLabel: "Familiar",
    badge: "Familiar",
    capacity: 3,
    bedType: "twin",
    bedLabel: "3 camas individuales",
    pricePerNight: 95,
    rating: 4.7,
    reviewCount: 54,
    size: 36,
    description:
      "Espaciosa habitación con tres camas individuales, ideal para grupos o familias. Amplio baño privado y zona de trabajo.",
    amenities: ["wifi", "tv", "ac", "shower", "fridge"],
    highlights: ["3 camas individuales", "Zona de trabajo incluida"],
    images: [imgCity, imgRoom, imgUrban],
  },
  {
    id: 5,
    name: "Suite Junior",
    category: "suite",
    categoryLabel: "Suite",
    badge: "Suite",
    capacity: 2,
    bedType: "king-suite",
    bedLabel: "Cama king + sofá cama",
    pricePerNight: 110,
    rating: 4.9,
    reviewCount: 89,
    size: 42,
    description:
      "Suite con sala de estar separada, cama king y sofá cama. Perfecta para estancias prolongadas o quienes buscan mayor privacidad y espacio.",
    amenities: ["wifi", "tv", "ac", "shower", "fridge", "coffee", "breakfast"],
    highlights: ["Sala de estar privada", "Desayuno incluido"],
    images: [imgUrban, imgExterior, imgRoom],
  },
  {
    id: 6,
    name: "Suite Ejecutiva",
    category: "suite",
    categoryLabel: "Suite",
    badge: "Suite",
    capacity: 4,
    bedType: "king-suite",
    bedLabel: "Cama king + 2 individuales",
    pricePerNight: 140,
    rating: 5.0,
    reviewCount: 42,
    size: 56,
    description:
      "Suite de lujo con zona de trabajo ejecutiva, cama king y dos camas individuales. Ideal para ejecutivos y familias que requieren espacio y confort premium.",
    amenities: ["wifi", "tv", "ac", "shower", "fridge", "coffee", "breakfast"],
    highlights: ["Zona ejecutiva con escritorio", "Servicio de habitación prioritario", "Desayuno incluido"],
    images: [imgExterior, imgUrban, imgCity],
  },
  {
    id: 7,
    name: "Suite Presidencial",
    category: "suite",
    categoryLabel: "Suite",
    badge: "Suite Presidencial",
    capacity: 6,
    bedType: "king-suite",
    bedLabel: "Cama king + habitaciones adicionales",
    pricePerNight: 200,
    rating: 5.0,
    reviewCount: 18,
    size: 85,
    description:
      "Nuestra suite más exclusiva. Dos habitaciones, sala comedor, vista panorámica y atención personalizada. La experiencia definitiva en Hotel Grand Galaxie.",
    amenities: ["wifi", "tv", "ac", "shower", "fridge", "coffee", "breakfast"],
    highlights: [
      "2 habitaciones independientes",
      "Sala comedor privada",
      "Check-in prioritario",
      "Desayuno y cena incluidos",
    ],
    images: [imgCity, imgExterior, imgUrban, imgRoom],
  },
];

/* ── Filter types ── */
type CategoryKey = "all" | "individual" | "deluxe" | "suite" | "familiar";
type GuestsKey   = "any" | "1" | "2" | "3" | "4+";
type PriceKey    = "any" | "budget" | "mid" | "premium";

const categoryOptions: { key: CategoryKey; label: string }[] = [
  { key: "all",        label: "Todas" },
  { key: "individual", label: "Individual" },
  { key: "deluxe",     label: "Deluxe" },
  { key: "suite",      label: "Suite" },
  { key: "familiar",   label: "Familiar" },
];

const guestOptions: { key: GuestsKey; label: string; icon: string }[] = [
  { key: "any", label: "Cualquiera", icon: "groups" },
  { key: "1",   label: "1 persona",  icon: "person" },
  { key: "2",   label: "2 personas", icon: "group" },
  { key: "3",   label: "3 personas", icon: "group_add" },
  { key: "4+",  label: "4+ personas",icon: "groups" },
];

const priceOptions: { key: PriceKey; label: string; sublabel: string; icon: string }[] = [
  { key: "any",     label: "Cualquier precio", sublabel: "",           icon: "sell" },
  { key: "budget",  label: "Económico",         sublabel: "$45 – $70",  icon: "payments" },
  { key: "mid",     label: "Confort",            sublabel: "$70 – $110", icon: "credit_card" },
  { key: "premium", label: "Premium",            sublabel: "$110+",      icon: "diamond" },
];

function matchesPrice(room: RoomListing, key: PriceKey): boolean {
  if (key === "any")     return true;
  if (key === "budget")  return room.pricePerNight <= 70;
  if (key === "mid")     return room.pricePerNight > 70 && room.pricePerNight <= 110;
  if (key === "premium") return room.pricePerNight > 110;
  return true;
}

function matchesGuests(room: RoomListing, key: GuestsKey): boolean {
  if (key === "any") return true;
  if (key === "4+")  return room.capacity >= 4;
  return room.capacity >= parseInt(key);
}

export default function HabitacionesPage() {
  const [category, setCategory] = useState<CategoryKey>("all");
  const [guests,   setGuests]   = useState<GuestsKey>("any");
  const [price,    setPrice]    = useState<PriceKey>("any");

  const gridRef   = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  /* ── filtering ── */
  const filtered = rooms.filter(
    (r) =>
      (category === "all" || r.category === category) &&
      matchesGuests(r, guests) &&
      matchesPrice(r, price)
  );

  const hasActiveFilters = category !== "all" || guests !== "any" || price !== "any";

  function clearAll() {
    setCategory("all");
    setGuests("any");
    setPrice("any");
  }

  /* active chip labels */
  const activeChips: { label: string; clear: () => void }[] = [];
  if (category !== "all") activeChips.push({ label: categoryOptions.find(o => o.key === category)!.label,  clear: () => setCategory("all") });
  if (guests   !== "any") activeChips.push({ label: guestOptions.find(o => o.key === guests)!.label,       clear: () => setGuests("any") });
  if (price    !== "any") activeChips.push({ label: priceOptions.find(o => o.key === price)!.label,        clear: () => setPrice("any") });

  /* ── entrance animation ── */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current!.children, {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
      });
    });
    return () => ctx.revert();
  }, []);

  /* ── animate grid on filter change ── */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!gridRef.current) return;
    gsap.from(gridRef.current.querySelectorAll("article"), {
      opacity: 0,
      y: 24,
      duration: 0.45,
      stagger: 0.06,
      ease: "power3.out",
    });
  }, [category, guests, price]);

  return (
    <div className={styles.page}>
      <AnnouncementBar />
      <Header />

      <main className={styles.main}>
        <div className={styles.inner}>

          {/* ── Page header ── */}
          <div className={styles.pageHeader} ref={headerRef}>
            <h1 className={styles.pageTitle}>HABITACIONES &amp; SUITES</h1>
            <p className={styles.pageSubtitle}>
              Encuentra la habitación perfecta para tu estadía en el corazón de Caracas.
            </p>
          </div>

          {/* ── Filter panel ── */}
          <div className={styles.filterPanel}>

            {/* Row 1 — Type */}
            <div className={styles.filterGroup}>
              <span className={styles.filterGroupLabel}>
                <span className="ms" aria-hidden>category</span>
                Tipo de habitación
              </span>
              <div className={styles.segmented}>
                {categoryOptions.map((opt) => (
                  <button
                    key={opt.key}
                    className={`${styles.seg} ${category === opt.key ? styles.segActive : ""}`}
                    onClick={() => setCategory(opt.key)}
                  >
                    {opt.label}
                    {opt.key !== "all" && (
                      <span className={styles.segCount}>
                        {rooms.filter(r => r.category === opt.key).length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.filterDivider} />

            {/* Row 2 — Guests + Price side by side */}
            <div className={styles.filterRow}>
              <div className={styles.filterGroup}>
                <span className={styles.filterGroupLabel}>
                  <span className="ms" aria-hidden>person</span>
                  Huéspedes
                </span>
                <div className={styles.iconGrid}>
                  {guestOptions.map((opt) => (
                    <button
                      key={opt.key}
                      className={`${styles.iconBtn} ${guests === opt.key ? styles.iconBtnActive : ""}`}
                      onClick={() => setGuests(opt.key)}
                      aria-label={opt.label}
                    >
                      <span className="ms" aria-hidden>{opt.icon}</span>
                      <span className={styles.iconBtnLabel}>{opt.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.filterColDivider} />

              <div className={styles.filterGroup}>
                <span className={styles.filterGroupLabel}>
                  <span className="ms" aria-hidden>sell</span>
                  Presupuesto
                </span>
                <div className={styles.iconGrid}>
                  {priceOptions.map((opt) => (
                    <button
                      key={opt.key}
                      className={`${styles.iconBtn} ${price === opt.key ? styles.iconBtnActive : ""}`}
                      onClick={() => setPrice(opt.key)}
                      aria-label={opt.label}
                    >
                      <span className="ms" aria-hidden>{opt.icon}</span>
                      <span className={styles.iconBtnLabel}>{opt.label}</span>
                      {opt.sublabel && (
                        <span className={styles.iconBtnSub}>{opt.sublabel}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* ── Active chips + result count ── */}
          <div className={styles.resultBar}>
            <p className={styles.resultCount}>
              <strong>{filtered.length}</strong>{" "}
              {filtered.length === 1 ? "habitación" : "habitaciones"}
            </p>
            {hasActiveFilters && (
              <div className={styles.activeChips}>
                {activeChips.map((chip) => (
                  <button
                    key={chip.label}
                    className={styles.chip}
                    onClick={chip.clear}
                  >
                    {chip.label}
                    <span className="ms" aria-hidden>close</span>
                  </button>
                ))}
                <button className={styles.clearAll} onClick={clearAll}>
                  Limpiar todo
                </button>
              </div>
            )}
          </div>

          {/* ── Grid ── */}
          {filtered.length > 0 ? (
            <div className={styles.grid} ref={gridRef}>
              {filtered.map((room) => (
                <RoomListingCard key={room.id} room={room} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <span className={`ms ${styles.emptyIcon}`}>search_off</span>
              <p className={styles.emptyTitle}>Sin resultados</p>
              <p className={styles.emptyBody}>Prueba ajustando los filtros.</p>
              <button className={styles.emptyBtn} onClick={clearAll}>
                Ver todas las habitaciones
              </button>
            </div>
          )}

          {/* ── CTA banner ── */}
          <div className={styles.ctaBanner}>
            <div className={styles.ctaText}>
              <h2 className={styles.ctaTitle}>¿NO ENCUENTRAS LO QUE BUSCAS?</h2>
              <p className={styles.ctaBody}>
                Contáctanos directamente por WhatsApp y te ayudamos a encontrar
                la opción perfecta para tu estadía.
              </p>
            </div>
            <a
              href="https://wa.me/584242330508"
              className={styles.ctaWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Contactar por WhatsApp
            </a>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
