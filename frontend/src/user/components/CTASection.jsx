import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { viewportOnce } from '../../hooks/useScrollReveal';

export default function CTASection() {
  return (
    <section className="relative py-28 overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1800&q=80"
        alt="Serein Resort terrace at night"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink-950/70" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl mx-auto text-center px-5"
      >
        <p className="text-xs tracking-[0.25em] uppercase text-gold-400 font-semibold mb-4">
          Your Room Is Waiting
        </p>
        <h2 className="font-display text-3xl sm:text-5xl text-ivory-50 leading-tight">
          Experience the Ultimate Luxury Retreat
        </h2>
        <p className="text-white/80 mt-5 max-w-lg mx-auto">
          Explore our exquisite accommodations and effortlessly reserve your stay.
        </p>
        <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="inline-block mt-8">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 bg-gold-500 text-ink-950 font-medium px-8 py-4 rounded-full hover:bg-gold-400 transition-colors"
          >
            Browse Rooms <ArrowRight size={17} />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
