import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles, Camera } from 'lucide-react';
import { OCCASIONS, STUDIO_STATS } from '../data/studioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero({ onSelectOccasion, onBookClick }) {
  const sectionRef = useRef(null);
  const occasionPills = OCCASIONS.filter((item) => item.id !== 'all');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[94vh] flex flex-col justify-between pt-28 pb-12 overflow-hidden"
    >
      {/* Parallax Background Image & Editorial Overlays */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85"
          alt="Editorial wedding couple in warm golden light"
          className="w-full h-full object-cover object-center opacity-45 animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F11]/85 via-[#0F0F11]/55 to-[#0F0F11]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F11]/95 via-[#0F0F11]/50 to-transparent" />
      </motion.div>

      {/* Subtle Ambient Champagne Glow */}
      <motion.div
        animate={{
          opacity: [0.18, 0.32, 0.18],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-1/4 w-[420px] h-[420px] rounded-full bg-[#C8A97E]/15 blur-[120px] z-0"
      />

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 my-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-[#C8A97E]/30 text-[#DEC5A1] text-xs uppercase tracking-[0.2em] mb-6 backdrop-blur-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C8A97E]" />
            <span>Studio &amp; On-Location Photography</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-[#F7F5F0] leading-[1.04]"
          >
            Every Occasion,{' '}
            <span className="italic text-[#C8A97E] font-normal">
              Timelessly
            </span>{' '}
            Framed.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-base sm:text-lg text-[#D0CBC3] max-w-xl leading-relaxed font-light"
          >
            From intimate weddings and editorial portraits to corporate galas
            and brand campaigns — we craft luminous visual stories tailored to
            your moment.
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#portfolio"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C8A97E] hover:bg-[#DEC5A1] text-[#0F0F11] text-sm font-semibold tracking-wide transition-colors shadow-lg shadow-[#C8A97E]/20"
            >
              <Camera className="w-4 h-4" />
              <span>Explore Portfolio</span>
            </motion.a>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onBookClick}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/20 text-[#F7F5F0] text-sm font-medium tracking-wide transition-colors backdrop-blur-sm cursor-pointer"
            >
              <span>Plan Your Session</span>
              <ArrowRight className="w-4 h-4 text-[#C8A97E]" />
            </motion.button>
          </motion.div>

          {/* Quick-Jump Occasion Pills */}
          <motion.div variants={itemVariants} className="mt-12">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#9A958E] mb-3">
              Browse by Occasion
            </p>
            <div className="flex flex-wrap gap-2">
              {occasionPills.map((occ) => (
                <motion.button
                  key={occ.id}
                  type="button"
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelectOccasion?.(occ.id)}
                  className="px-4 py-1.5 rounded-full text-xs bg-[#18181B]/80 hover:bg-[#C8A97E]/20 border border-white/10 hover:border-[#C8A97E]/60 text-[#F7F5F0] transition-colors cursor-pointer"
                >
                  {occ.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Floating Editorial Polaroid / Frame Stack (Desktop) */}
        <div className="hidden lg:block lg:col-span-5 relative h-[430px]">
          <motion.div
            initial={{ opacity: 0, x: 40, rotate: -6 }}
            animate={{ opacity: 1, x: 0, rotate: -6 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotate: -10, scale: 1.04, zIndex: 30 }}
            className="absolute left-4 top-8 w-56 h-72 rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#18181B] cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80"
              alt="Portrait editorial"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0F0F11] to-transparent text-[11px] text-[#DEC5A1]">
              Portraits &amp; Headshots
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 5 }}
            animate={{ opacity: 1, y: [0, -10, 0], rotate: 5 }}
            transition={{
              opacity: { duration: 0.9, delay: 0.5 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ rotate: 8, scale: 1.05, zIndex: 30 }}
            className="absolute right-2 top-0 w-60 h-80 rounded-2xl overflow-hidden border border-[#C8A97E]/40 shadow-2xl bg-[#18181B] z-10 cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80"
              alt="Fashion editorial"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#0F0F11] to-transparent text-xs text-[#F7F5F0] font-serif">
              Fashion &amp; Editorial
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
            animate={{ opacity: 1, scale: 1, rotate: 1 }}
            transition={{ duration: 0.9, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ rotate: -2, scale: 1.05, zIndex: 30 }}
            className="absolute left-24 bottom-0 w-56 h-56 rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#18181B] z-20 cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80"
              alt="Wedding celebration"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#0F0F11] to-transparent text-[11px] text-[#DEC5A1]">
              Weddings &amp; Galas
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Studio Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-8 border-t border-white/10"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {STUDIO_STATS.map((stat) => (
            <div key={stat.label}>
              <div className="font-serif text-3xl sm:text-4xl text-[#C8A97E]">
                {stat.value}
              </div>
              <div className="text-xs uppercase tracking-wider text-[#9A958E] mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
