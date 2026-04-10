"use client";

import { useEffect, useRef } from "react";
import styles from "./ReviewsSection.module.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const imgLine1 = "http://localhost:3845/assets/469a4d7ec15604441e0ab9bd8b7ccd203421219f.svg";
const imgLine2 = "http://localhost:3845/assets/688f15f7d30d54977d51071ea770d1d2668e0205.svg";
const imgLine3 = "http://localhost:3845/assets/bdc33c84f400e4e213e31e48352ab1630f78e3fa.svg";

interface Review {
  id: number;
  name: string;
  source: string;
  line: string;
  text: string;
}

const leftReviews: Review[] = [
  {
    id: 1,
    name: "Danny Lee",
    source: "De Google Reviews",
    line: imgLine1,
    text: '"Excelente servicio muy seguro todo limpio y mucha educación por parte de personal .. todo cerca y muy cómodo, agua potable de Ozono y agua para tomar en las habitaciones, el wifi espectacular buena señal.. mil gracias me estadía de 4 días fue excelente y me sentí como en casa"',
  },
  {
    id: 2,
    name: "Andric Gonzalez",
    source: "De Google Reviews",
    line: imgLine2,
    text: '"Tuve una excelente experiencia en el Hotel Grand Galaxie. Es un lugar muy bonito, limpio y acogedor, con un ambiente tranquilo que invita al descanso. El personal es amable y atento, siempre dispuesto a ayudar en lo que uno necesite. Las instalaciones son modernas y bien cuidadas, y la estadía en general fue realmente agradable."',
  },
];

const rightReview: Review = {
  id: 3,
  name: "Genezaret Ruiz",
  source: "De Google Reviews",
  line: imgLine3,
  text: `"Mi experiencia en el Hotel Grand Galaxie fue excelente. Desde el momento en que llegué, todo el personal fue increíblemente amable, atento y servicial. Me hicieron sentir cuidada en cada detalle y siempre estuvieron disponibles para ayudarme con cualquier necesidad durante mi estadía.

Las instalaciones son cómodas, la ubicación es práctica y la atención realmente marca la diferencia. Se nota el compromiso del equipo por brindar una estancia agradable y segura.

Definitivamente lo recomiendo y volvería sin dudarlo.
Gracias por la hospitalidad y por hacer mi viaje mucho más fácil y agradable."`,
};

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className={styles.reviewItem}>
      <div className={styles.reviewerRow}>
        <div className={styles.reviewerNameGroup}>
          <p className={styles.reviewerName}>{review.name}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={review.line} alt="" className={styles.reviewerLine} aria-hidden />
        </div>
        <p className={styles.reviewerSource}>{review.source}</p>
      </div>
      <p className={styles.reviewText}>{review.text}</p>
    </div>
  );
}

export default function ReviewsSection() {
  const headingRef = useRef<HTMLDivElement>(null);
  const colLeftRef = useRef<HTMLDivElement>(null);
  const colRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
        opacity: 0,
        y: 40,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from(colLeftRef.current!.children, {
        scrollTrigger: { trigger: colLeftRef.current, start: "top 80%" },
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.2,
        ease: "power3.out",
      });

      gsap.from(colRightRef.current, {
        scrollTrigger: { trigger: colRightRef.current, start: "top 80%" },
        opacity: 0,
        y: 30,
        duration: 0.7,
        delay: 0.1,
        ease: "power3.out",
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.heading} ref={headingRef}>
          <h2 className={styles.title}>RESEÑAS</h2>
          <p className={styles.subtitle}>
            Tus reseñas son muy importantes para nosotros y nos ayudan a seguir mejorando tu
            experiencia en cada estadía.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Mobile: all cards stacked. Desktop: left column */}
          <div className={styles.colLeft} ref={colLeftRef}>
            {leftReviews.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>

          {/* Desktop: right column */}
          <div className={styles.colRight} ref={colRightRef}>
            <ReviewCard review={rightReview} />
          </div>
        </div>
      </div>
    </section>
  );
}
