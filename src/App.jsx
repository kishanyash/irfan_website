import PublicLayout from './components/PublicLayout.jsx';
import Hero from './components/Hero.jsx';
import ShopByUse from './components/ShopByUse.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import CustomStrip from './components/CustomStrip.jsx';
import WhyUs from './components/WhyUs.jsx';
import TrustedBy from './components/TrustedBy.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Reviews from './components/Reviews.jsx';
import ContactForm from './components/ContactForm.jsx';
import FAQ from './components/FAQ.jsx';

export default function App() {
  return (
    <PublicLayout>
      <Hero />
      <ShopByUse />
      <ProductGrid />
      <WhyUs />
      <TrustedBy />
      <CustomStrip />
      <HowItWorks />
      <Reviews />
      <ContactForm />
      <FAQ />
    </PublicLayout>
  );
}
