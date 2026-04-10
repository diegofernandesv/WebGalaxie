"use client";

import { useEffect, useRef } from "react";
import styles from "./BookingSection.module.css";
import Button from "../ui/Button";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const imgBooking = "http://localhost:3845/assets/33b2b3f33c5fb6f8d98a45769bd795bf57447af7.png";

export default function BookingSection() {
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(textRef.current, {
        scrollTrigger: { trigger: textRef.current, start: "top 80%" },
        opacity: 0,
        x: -50,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.from(imageRef.current, {
        scrollTrigger: { trigger: imageRef.current, start: "top 80%" },
        opacity: 0,
        scale: 0.95,
        duration: 0.8,
        ease: "power3.out",
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className={styles.section} id="reservar">
      <div className={styles.inner}>
        <div className={styles.textGroup} ref={textRef}>
          <h2 className={styles.title}>ESTÁS LISTO PARA HACER TU RESERVA?</h2>
          <Button href="#reservar" variant="primary">
            Reserva Aquí
          </Button>
        </div>

        <div className={styles.imageWrapper} ref={imageRef}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgBooking} alt="Hotel Grand Galaxie — exterior" className={styles.image} />
        </div>
      </div>
    </section>
  );
}
