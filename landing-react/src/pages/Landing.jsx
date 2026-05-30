import Navbar from '../components/sections/Navbar/Navbar';
import Hero from '../components/sections/Hero/Hero';
import Features from '../components/sections/Features/Features';
import Pricing from '../components/sections/Pricing/Pricing';
import Testimonials from '../components/sections/Testimonials/Testimonials';
import ContactForm from '../components/sections/ContactForm/ContactForm';
import Footer from '../components/sections/Footer/Footer';

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
