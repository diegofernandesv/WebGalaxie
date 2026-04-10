import styles from "./RoomCard.module.css";
import Button from "../ui/Button";

const imgPersonIcon = "http://localhost:3845/assets/939d199d2821a0ab2ffc1fdc91af5d2f963dedae.svg";

export interface RoomData {
  id: number;
  name: string;
  capacity: string;
  price: string;
  description: string;
  image: string;
}

interface RoomCardProps {
  room: RoomData;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <article className={styles.card}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={room.image} alt={room.name} className={styles.image} />

      <div className={styles.info}>
        <div className={styles.header}>
          <h3 className={styles.name}>{room.name}</h3>
          <div className={styles.capacity}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgPersonIcon} alt="Personas" className={styles.capacityIcon} />
            <p className={styles.capacityText}>{room.capacity}</p>
          </div>
        </div>
        <p className={styles.description}>{room.description}</p>
      </div>

      <div className={styles.footer}>
        <p className={styles.price}>{room.price}</p>
        <Button href="#reservar" variant="dark" size="sm">
          Ver más
        </Button>
      </div>
    </article>
  );
}
