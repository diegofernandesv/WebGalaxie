"use client";

import { useState } from "react";
import styles from "./Header.module.css";
import Button from "../ui/Button";

const imgLogo = "http://localhost:3845/assets/a8c66ad735423735f2a67c0cc0d337c2d72afdd0.png";
const imgLanguage = "http://localhost:3845/assets/b5cb8f46366502f3c228b88f72bbb3d7bfba1e3b.svg";
const imgChevronDown = "http://localhost:3845/assets/1a12e7c629694ae02690c743c97508ebc2824cbc.svg";

const navLinks = [
  { label: "Home", href: "#", active: true },
  { label: "Habitaciones", href: "#habitaciones" },
  { label: "Servicios", href: "#servicios" },
  { label: "Info", href: "#info" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      {/* ── Mobile bar ── */}
      <div className={styles.mobileNav}>
        <a href="#" className={styles.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgLogo} alt="Hotel Grand Galaxie" className={styles.logo} />
          <p className={styles.brandName}>Hotel Grand Galaxie</p>
        </a>
        <button
          className={styles.menuBtn}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <div className={styles.menuIcon}>
            <span />
            <span />
            <span />
          </div>
        </button>
      </div>

      {/* ── Mobile drawer ── */}
      <div className={`${styles.drawer} ${menuOpen ? styles.open : ""}`}>
        <nav className={styles.drawerLinks}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`${styles.drawerLink} ${link.active ? styles.active : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className={styles.drawerActions}>
          <Button href="#reservar" variant="primary" size="sm">
            Reservar ahora
          </Button>
          <button className={styles.drawerLangBtn} aria-label="Cambiar idioma">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgLanguage} alt="" width={24} height={24} aria-hidden />
            EN
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgChevronDown} alt="" width={24} height={24} aria-hidden />
          </button>
        </div>
      </div>

      {/* ── Desktop bar ── */}
      <div className={styles.desktopNav}>
        <div className={styles.desktopLeft}>
          <a href="#" className={styles.brand}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgLogo} alt="Hotel Grand Galaxie" className={styles.logo} />
            <p className={styles.brandName}>Hotel Grand Galaxie</p>
          </a>
          <nav className={styles.desktopLinks}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`${styles.navLink} ${link.active ? styles.active : ""}`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.desktopRight}>
          <Button href="#reservar" variant="primary" size="sm">
            Reserva Ya
          </Button>
          <button className={styles.langBtn} aria-label="Cambiar idioma">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgLanguage} alt="" className={styles.langBtnIcon} aria-hidden />
            <span className={styles.langBtnLabel}>EN</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgChevronDown} alt="" className={styles.langBtnChevron} aria-hidden />
          </button>
        </div>
      </div>
    </header>
  );
}
