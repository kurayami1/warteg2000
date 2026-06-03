import ContactBar from "@/components/ContactBar";
import HeroBanner from "@/components/HeroBanner";
import OurVision from "@/components/OurVision";
import FoodCarousel from "@/components/FoodCarousel";
import Pricing from "@/components/Pricing";
import ComparisonTable from "@/components/ComparisonTable";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";

const page = () => {
  return (
    <main>
      <HeroBanner />
      <ContactBar />
      <OurVision />
      <FoodCarousel />
      <Pricing />
      <ComparisonTable />
      <ContactUs />
      <Footer />
    </main>
  )
}

export default page
