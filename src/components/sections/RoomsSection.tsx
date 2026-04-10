"use client";

import { useEffect, useRef } from "react";
import styles from "./RoomsSection.module.css";
import Button from "../ui/Button";
import RoomCard, { type RoomData } from "./RoomCard";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const imgRoom = "http://localhost:3845/assets/0911218bbbef7f5855e17e91812b9d47353f403a.png";

const rooms: RoomData[] = [
  {
    id: 1,
    name: "Deluxe Queen",
    capacity: "2 personas",
    price: "70 USD / Noche",
    image: imgRoom,
    description:
      'Habitacion Matrimonial con cama Queen (1,60 x 2,00 Mts) para dos personas, esta cama se puede convertir en dos camas individuales (0,80 x 2,00 Mts c/u), baño provado, TV 43", Nevera',
  },
  {
    id: 2,
    name: "Deluxe Queen",
    capacity: "2 personas",
    price: "70 USD / Noche",
    image: imgRoom,
    description:
      'Habitacion Matrimonial con cama Queen (1,60 x 2,00 Mts) para dos personas, esta cama se puede convertir en dos camas individuales (0,80 x 2,00 Mts c/u), baño provado, TV 43", Nevera',
  },
  {
    id: 3,
    name: "Deluxe Queen",
    capacity: "2 personas",
    price: "70 USD / Noche",
    image: imgRoom,
    description:
      'Habitacion Matrimonial con cama Queen (1,60 x 2,00 Mts) para dos personas, esta cama se puede convertir en dos camas individuales (0,80 x 2,00 Mts c/u), baño provado, TV 43", Nevera',
  },
  {
    id: 4,
    name: "Deluxe Queen",
    capacity: "2 personas",
    price: "70 USD / Noche",
    image: imgRoom,
    description:
      'Habitacion Matrimonial con cama Queen (1,60 x 2,00 Mts) para dos personas, esta cama se puede convertir en dos camas individuales (0,80 x 2,00 Mts c/u), baño provado, TV 43", Nevera',
  },
];

export default function RoomsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const colLeftRef = useRef<HTMLDivElement>(null);
  const colRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        scrollTrigger: { trigger: headerRef.current, start: "top 85%" },
        opacity: 0,
        y: 40,
        duration: 0.7,
        ease: "power3.out",
      });

      // Left column cards stagger in from left
      gsap.from(colLeftRef.current!.children, {
        scrollTrigger: { trigger: colLeftRef.current, start: "top 80%" },
        opacity: 0,
        x: -50,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
      });

      // Right column cards stagger in from right
      gsap.from(colRightRef.current!.children, {
        scrollTrigger: { trigger: colRightRef.current, start: "top 80%" },
        opacity: 0,
        x: 50,
        duration: 0.7,
        stagger: 0.15,
        ease: "power3.out",
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className={styles.section} id="habitaciones">
      <div className={styles.inner}>
        <div className={styles.header} ref={headerRef}>
          <h2 className={styles.title}>HABITACIONES DESTACADAS</h2>
          <Button href="#habitaciones" variant="primary" size="sm">
            Ver todas las habitaciones
          </Button>
        </div>

        <div className={styles.grid}>
          {/* Left column: cards 1 & 2, top-aligned */}
          <div className={styles.col} ref={colLeftRef}>
            <RoomCard room={rooms[0]} />
            <RoomCard room={rooms[1]} />
          </div>
          {/* Right column: cards 3 & 4, offset 162px down on desktop */}
          <div className={`${styles.col} ${styles.colRight}`} ref={colRightRef}>
            <RoomCard room={rooms[2]} />
            <RoomCard room={rooms[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}
