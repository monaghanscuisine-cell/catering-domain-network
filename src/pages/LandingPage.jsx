import Hero from "../components/Hero.jsx";
import QuoteForm from "../components/QuoteForm.jsx";
import {
  AreaRail,
  CtaBand,
  Faqs,
  FeatureSplit,
  Gallery,
  IntroBand,
  PackagesPreview,
  ServiceGrid,
} from "../components/Sections.jsx";

export default function LandingPage() {
  return (
    <main>
      <Hero />
      <AreaRail />
      <IntroBand />
      <ServiceGrid />
      <PackagesPreview />
      <FeatureSplit />
      <Gallery />
      <Faqs />
      <QuoteForm />
      <CtaBand />
    </main>
  );
}
