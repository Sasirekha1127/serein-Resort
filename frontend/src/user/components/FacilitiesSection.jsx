import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import facilities from '../../data/facilities.json';
import SectionHeading from './SectionHeading';
import { useScrollReveal, viewportOnce } from '../../hooks/useScrollReveal';

export default function FacilitiesSection() {
  const { container, item } = useScrollReveal();

  return (
    <section className="bg-ivory-50 py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          eyebrow="Resort Amenities"
          title="World-Class Facilities"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14"
        >
          {facilities.map((f) => {
            const Icon = Icons[f.icon] || Icons.Sparkles;
            return (
              <motion.div
                key={f.id}
                variants={item}
                whileHover={{ y: -6, scale: 1.01 }}
                className="rounded-3xl border border-ivory-300 bg-ivory-200 p-6 shadow-card hover:shadow-soft transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-2xl bg-gold-500/15 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-gold-500" />
                </div>
                <h3 className="font-display text-lg text-ink-950 mb-2">{f.name}</h3>
                <p className="text-sm text-ink-700 leading-relaxed">{f.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
