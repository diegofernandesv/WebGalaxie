"use client";

import { useEffect, useRef } from "react";
import styles from "./LocationSection.module.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const imgLocation = "http://localhost:3845/assets/76c49e855ee34bdc160afed583a1c465938a48ee.png";
const imgMapVector = "http://localhost:3845/assets/c9818123ad39a85d21b422e870381d3fe7ff1833.svg";

export default function LocationSection() {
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
        x: 50,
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
    <section className={styles.section} id="info">
      <div className={styles.inner}>
        <div className={styles.textGroup} ref={textRef}>
          <h2 className={styles.title}>CARACAS MÁS CERCA DE LO QUE LO NECESITAS</h2>
          <p className={styles.body}>
            Hospédate en una ubicación estratégica para moverte con facilidad entre el centro
            histórico, instituciones clave y puntos de interés de la ciudad.
          </p>
        </div>

        {/* Mobile: photo; Desktop: map SVG */}
        <div className={styles.imageWrapper} ref={imageRef}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgLocation}
            alt="Ubicación en Caracas"
            className={`${styles.image} ${styles.mobileImage}`}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imgMapVector}
            alt="Mapa de Caracas"
            className={`${styles.image} ${styles.desktopImage}`}
          />
          <div className={styles.mapTooltip}>
            <p className={styles.mapTooltipText}>
              Hotel Grand Galaxie, Avenida Oeste 7, Caracas 1010, Distrito Capital, Venezuela
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
