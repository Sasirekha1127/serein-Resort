import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import reviews from '../../data/reviews.json';
import SectionHeading from './SectionHeading';
import { useScrollReveal, viewportOnce } from '../../hooks/useScrollReveal';

export default function ReviewsSection() {
  const { container, item } = useScrollReveal();

  return (
    <section className="py-24 bg-ivory-100">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          title="Memorable Guest Experiences"
          align="center"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14"
        >
          {reviews.map((r) => (
            <motion.div
              key={r.id}
              variants={item}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-ivory-200 border border-ivory-300 shadow-card p-6 flex flex-col hover:shadow-soft transition-all duration-300"
            >
              <Quote size={22} className="text-gold-500 mb-3" />
              <p className="text-sm text-ink-800/80 leading-relaxed flex-1">"{r.text}"</p>
              <div className="flex items-center gap-1 my-4">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={13} className="fill-gold-500 text-gold-500" />
                ))}
              </div>
              <div className="flex items-center gap-3">
                <img src={r.avatar} alt={r.name} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-ink-950">{r.name}</p>
                  <p className="text-xs text-ink-700/50">{r.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
