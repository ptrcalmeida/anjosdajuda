import Hero from "@/components/home/Hero";
import CastracaoHighlight from "@/components/home/CastracaoHighlight";
import FeaturedPets from "@/components/home/FeaturedPets";
import Stats from "@/components/home/Stats";
import MissionPillars from "@/components/home/MissionPillars";
import ImpactChain from "@/components/home/ImpactChain";
import ApadrinhamentoCallout from "@/components/home/ApadrinhamentoCallout";
import RescueHighlight from "@/components/home/RescueHighlight";
import FoodPartnership from "@/components/home/FoodPartnership";
import Testimonial from "@/components/home/Testimonial";
import FinalCTA from "@/components/home/FinalCTA";

// Regera a página uma vez por dia, para mutirões passados saírem da agenda.
export const revalidate = 86400;

export default function HomePage() {
  return (
    <>
      <Hero />
      <CastracaoHighlight />
      <FeaturedPets />
      <Stats />
      <MissionPillars />
      <ImpactChain />
      <ApadrinhamentoCallout />
      <RescueHighlight />
      <FoodPartnership />
      <Testimonial />
      <FinalCTA />
    </>
  );
}
