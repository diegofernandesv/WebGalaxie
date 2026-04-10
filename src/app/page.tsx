import styles from "./page.module.css";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import LocationSection from "@/components/sections/LocationSection";
import RoomsSection from "@/components/sections/RoomsSection";
import PurposesSection from "@/components/sections/PurposesSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import BookingSection from "@/components/sections/BookingSection";

export default function Home() {
  return (
    <div className={styles.page}>
      <AnnouncementBar />
      <Header />
      <main className={styles.main}>
        <HeroSection />
        <LocationSection />
        <RoomsSection />
        <PurposesSection />
        <ReviewsSection />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}
