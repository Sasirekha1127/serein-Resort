import AboutSection from '../components/AboutSection';
import FacilitiesSection from '../components/FacilitiesSection';
import ReviewsSection from '../components/ReviewsSection';
import CTASection from '../components/CTASection';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="pt-20">
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1800&q=80"
          alt="Serein Resort"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-950/55" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 text-center px-6"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-gold-400 font-semibold mb-3">About Us</p>
          <h1 className="font-display text-4xl sm:text-5xl text-ivory-50">The Story of Serein</h1>
        </motion.div>
      </section>
      <AboutSection />
      <FacilitiesSection />
      <ReviewsSection />
      <CTASection />
    </div>
  );
}
