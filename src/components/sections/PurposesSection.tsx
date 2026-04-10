"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./PurposesSection.module.css";
import Button from "../ui/Button";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const imgArrowForward = "http://localhost:3845/assets/2b261001876eb84d8b4688daaf468d7a052763a6.svg";

// Each purpose has its own image for the hover preview
// imageLeft: horizontal position of the hover preview relative to the list container.
// Item 1 at 663px (Figma default), item 2 +80px right, item 3 -80px left.
const purposes = [
  {
    id: 1,
    label: "Para turismo urbano",
    image: "http://localhost:3845/assets/18b1da5f9641a96e57f1e2b33ae322c237bd782f.png",
    imageLeft: 663,
  },
  {
    id: 2,
    label: "Para diligencias y trámites",
    image: "http://localhost:3845/assets/76c49e855ee34bdc160afed583a1c465938a48ee.png",
    imageLeft: 743,
  },
  {
    id: 3,
    label: "Para viajes de negocio",
    image: "http://localhost:3845/assets/33b2b3f33c5fb6f8d98a45769bd795bf57447af7.png",
    imageLeft: 583,
  },
];

export default function PurposesSection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [imageTop, setImageTop] = useState(0);
  const [imageLeft, setImageLeft] = useState(purposes[0].imageLeft);
  const listRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = (
    e: React.MouseEvent<HTMLDivElement>,
    idx: number
  ) => {
    const item = e.currentTarget;
    const list = listRef.current;
    if (list) {
      const itemRect = item.getBoundingClientRect();
      const listRect = list.getBoundingClientRect();
      const top = itemRect.top - listRect.top + (itemRect.height - 197) / 2;
      setImageTop(top);
    }
    setImageLeft(purposes[idx].imageLeft);
    setActiveIdx(idx);
  };

  const handleMouseLeave = () => {
    setActiveIdx(null);
  };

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

      gsap.from(listRef.current!.querySelectorAll(`.${styles.item}`), {
        scrollTrigger: { trigger: listRef.current, start: "top 80%" },
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.12,
        ease: "power3.out",
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section className={styles.section} id="servicios">
      <div className={styles.inner}>
        <div className={styles.header} ref={headerRef}>
          <h2 className={styles.title}>UNA ESTADÍA QUE SE ADAPTA A TU MOTIVO DE VIAJE</h2>
          <Button href="#servicios" variant="primary" size="sm">
            Servicios
          </Button>
        </div>

        <div className={styles.contentCol}>
          <div className={styles.list} ref={listRef}>
            {/* Floating hover image — desktop only, absolutely positioned inside the list */}
            <div
              className={styles.floatingImage}
              style={{
                opacity: activeIdx !== null ? 1 : 0,
                top: `${imageTop}px`,
                left: `${imageLeft}px`,
              }}
              aria-hidden
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeIdx !== null ? purposes[activeIdx].image : purposes[0].image}
                alt=""
              />
            </div>

            {purposes.map((purpose, idx) => (
              <div
                key={purpose.id}
                className={styles.item}
                onMouseEnter={(e) => handleMouseEnter(e, idx)}
                onMouseLeave={handleMouseLeave}
              >
                <p className={styles.itemLabel}>{purpose.label}</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imgArrowForward} alt="" className={styles.itemArrow} aria-hidden />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
