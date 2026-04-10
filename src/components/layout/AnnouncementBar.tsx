import styles from "./AnnouncementBar.module.css";

export default function AnnouncementBar() {
  return (
    <div className={styles.bar}>
      <p className={styles.text}>
        Tienes alguna pregunta? Contáctanos a través de nuestro{" "}
        <strong>Whatsapp +58 424 233 0508</strong>
      </p>
    </div>
  );
}
