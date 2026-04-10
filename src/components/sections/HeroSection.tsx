"use client";

import { useEffect, useRef } from "react";
import styles from "./HeroSection.module.css";
import Button from "../ui/Button";
import { gsap } from "@/lib/gsap";

const imgHero = "http://localhost:3845/assets/0911218bbbef7f5855e17e91812b9d47353f403a.png";

export default function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(titleRef.current, { opacity: 0, y: 50, duration: 0.9 })
        .from(subtitleRef.current, { opacity: 0, y: 30, duration: 0.7 }, "-=0.5")
        .from(btnRef.current, { opacity: 0, y: 20, duration: 0.6 }, "-=0.4");
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.imageWrapper}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imgHero} alt="Hotel Grand Galaxie — Caracas" className={styles.image} />
      </div>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <div className={styles.textGroup}>
          <h1 className={styles.title} ref={titleRef}>QUÉDATE EN EL CORAZÓN DE CARACAS</h1>
          <p className={styles.subtitle} ref={subtitleRef}>
            Comodidad, ubicación y atención 24 horas para una estadía sin complicaciones.
          </p>
        </div>
        <div ref={btnRef}>
          <Button href="#reservar" variant="primary">
            Reservar ahora
          </Button>
        </div>
      </div>
    </section>
  );
}
