import { motion } from 'framer-motion';
import { viewportOnce } from '../../hooks/useScrollReveal';

export default function AboutSection() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1000&q=80"
            alt="Serein Resort courtyard"
            className="rounded-[2rem] shadow-soft w-full h-[420px] object-cover"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="absolute -bottom-8 -right-4 sm:right-6 glass rounded-3xl p-6 shadow-soft w-52"
          >
            <p className="font-display text-3xl text-ink-950">14</p>
            <p className="text-xs text-ink-700/60 mt-1">years of quiet hospitality on this coastline</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <p className="text-xs tracking-[0.25em] uppercase text-gold-600 font-semibold mb-3">Our Story</p>
          <h2 className="font-display text-3xl sm:text-4xl text-ink-950 mb-5">
            A Legacy of Exceptional Hospitality
          </h2>
          <p className="text-ink-700/70 leading-relaxed mb-4">
            Established in 2012, Serein Resort has grown from an intimate beachfront retreat into a premier luxury destination. Our philosophy is rooted in uncompromising quality and attentive service, ensuring every detail of your stay is meticulously curated to provide maximum comfort and tranquility.
          </p>
          <p className="text-ink-700/70 leading-relaxed">
            Today, we are proud to welcome guests from around the globe, maintaining our enduring commitment to delivering an extraordinary experience of rest and rejuvenation.
          </p>
          <div className="grid grid-cols-3 gap-6 mt-8">
            {[
              { n: '48', l: 'Rooms & Suites' },
              { n: '4.8', l: 'Average Rating' },
              { n: '12k+', l: 'Happy Guests' },
            ].map((s) => (
              <div key={s.l} className="crest-divider flex-col items-start">
                <p className="font-display text-2xl text-ink-950">{s.n}</p>
                <p className="text-xs text-ink-700/55 mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
