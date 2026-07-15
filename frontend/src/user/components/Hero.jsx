import { motion } from 'framer-motion';
import SearchBar from '../../components/SearchBar';

export default function Hero({ onSearch }) {
  return (
    <section className="relative min-h-[92vh] flex items-end overflow-hidden">
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1800&q=80"
          alt="Serein Resort infinity pool at dusk"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-ink-950/20" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pb-16 pt-40 w-full">
        {/* <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="crest-divider text-gold-400 text-xs tracking-[0.3em] uppercase font-semibold mb-5 max-w-xs"
        >
          Exclusive Coastal Retreat
        </motion.p> */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl sm:text-5xl lg:text-6xl text-ivory-50 leading-[1.05] max-w-3xl"
        >
          Experience Unrivaled Luxury
          <br /> by the Water's Edge.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-ivory-100/80 text-base sm:text-md mt-6 max-w-xl"
        >
          Serein Resort & Spa is a premier luxury destination offering world-class accommodations, impeccable service, and an unforgettable waterfront experience.
        </motion.p>

        <div className="mt-12 mx-auto max-w-[95%] sm:max-w-[85%] xl:max-w-5xl">
          <SearchBar onSearch={onSearch} />
        </div>
      </div>
    </section>
  );
}
