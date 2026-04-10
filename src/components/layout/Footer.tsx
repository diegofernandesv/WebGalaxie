import styles from "./Footer.module.css";

const imgLogo = "http://localhost:3845/assets/a8c66ad735423735f2a67c0cc0d337c2d72afdd0.png";

const navLinks = [
  { label: "Home", href: "#", active: true },
  { label: "Habitaciones", href: "#habitaciones" },
  { label: "Servicios", href: "#servicios" },
  { label: "Info", href: "#info" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>

        {/* Left group: brand + vertical nav */}
        <div className={styles.leftGroup}>
          <a href="#" className={styles.brand}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgLogo} alt="Hotel Grand Galaxie" className={styles.logo} />
            <p className={styles.brandName}>Hotel Grand Galaxie</p>
          </a>

          <nav>
            <ul className={styles.navLinks}>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={`${styles.navLink} ${link.active ? styles.active : ""}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Right: contact info */}
        <div className={styles.contact}>
          <p className={styles.contactText}>
            Tienes alguna pregunta? Contáctanos a través de nuestro{" "}
            <strong>Whatsapp +58 424 233 0508</strong>
          </p>
          <div className={styles.social}>
            <a href="#" className={styles.socialLink}>Instagram</a>
            <a href="#" className={styles.socialLink}>Email</a>
          </div>
          <p className={styles.copyright}>Hotel Grand Galaxie® 2026</p>
          <p className={styles.address}>
            USA Oficina: FERCAT INVESTMENT LLC 12211 Regency Village Drive, Orlando, FL 32821
          </p>
        </div>

      </div>
    </footer>
  );
}
