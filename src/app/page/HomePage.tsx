import HeroSection from '../components/sections/HeroSection';
import SegmentSection from '../components/sections/SegmentSection';
import ServicesSection from '../components/sections/ServicesSection';
import BeforeAfterSection from '../components/sections/BeforeAfterSection';
import CalculatorSection from '../components/sections/CalculatorSection';
import HowWeWorkSection from '../components/sections/HowWeWorkSection';
import WhyUsSection from '../components/sections/WhyUsSection';
import ReviewsSection from '../components/sections/ReviewsSection';
import FAQSection from '../components/sections/FAQSection';
import CTASection from '../components/sections/CTASection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SegmentSection />
      <ServicesSection />
      <BeforeAfterSection />
      <CalculatorSection />
      <HowWeWorkSection />
      <WhyUsSection />
      <ReviewsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
