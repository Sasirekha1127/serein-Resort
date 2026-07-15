import { motion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && (
        <p className="text-xs tracking-[0.25em] uppercase text-gold-600 font-semibold mb-3">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl text-ink-950">{title}</h2>
      {description && <p className="text-ink-700/65 mt-4 leading-relaxed">{description}</p>}
    </motion.div>
  );
}
