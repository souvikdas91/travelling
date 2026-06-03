import HeroSection from "@/components/HeroSection/HeroSection";
import Services from "@/components/Services/Services";
import Destinations from "@/components/Destinations/Destinations";
import BookTrip from "@/components/BookTrip/BookTrip";
import Testimonials from "@/components/Testimonials/Testimonials";
import Subscribe from "@/components/Subscribe/Subscribe";
import Footer from "@/components/Footer/Footer";

export const metadata = {
  title: "Jadoo - Travel, enjoy and live a new and full life",
  description: "Book bookings, flights, hotels, and find destinations around the world with Jadoo Travel Agency.",
};

export default function Home() {
  return (
    <main style={{ minHeight: "100vh" }}>
      <HeroSection />
      <Services />
      <Destinations />
      <BookTrip />
      <Testimonials />
      <Subscribe />
      <Footer />
    </main>
  );
}
