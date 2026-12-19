import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { OCCASIONS } from '../data/studioData';

function TiltOccasionCard({ occ, idx, isActive, onSelect }) {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightX = useMotionValue(50);
  const spotlightY = useMotionValue(50);

  const rotateX = useSpring(mouseY, { stiffness: 150, damping: 22, mass: 0.8 });
  const rotateY = useSpring(mouseX, { stiffness: 150, damping: 22, mass: 0.8 });

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${spotlightX}% ${spotlightY}%, rgba(200, 169, 126, 0.22), transparent 70%)`;

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    mouseX.set((px - 0.5) * 14);
    mouseY.set((0.5 - py) * 14);
    spotlightX.set(px * 100);
    spotlightY.set(py * 100);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    spotlightX.set(50);
    spotlightY.set(50);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, clipPath: 'inset(10% 0% 0% 0% round 16px)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.8,
        delay: idx * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1100 }}
    >
      <motion.button
        ref={cardRef}
        type="button"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect?.(occ.id)}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileTap={{ scale: 0.98 }}
        className={`group relative w-full h-[380px] rounded-2xl overflow-hidden text-left border transition-colors duration-300 cursor-pointer ${
          isActive
            ? 'border-[#C8A97E] ring-1 ring-[#C8A97E]/50'
            : 'border-white/10 hover:border-[#C8A97E]/60'
        }`}
      >
        {/* Background Cover */}
        <img
          src={occ.coverImage}
          alt={occ.label}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
        />

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F11] via-[#0F0F11]/45 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

        {/* Dynamic Mouse Spotlight Sheen */}
        <motion.div
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Top Price Pill */}
        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#0F0F11]/75 backdrop-blur-md border border-white/15 text-[11px] font-medium text-[#DEC5A1]">
          From LKR {occ.startingPrice.toLocaleString()}
        </div>

        {/* Bottom Content */}
        <div
          style={{ transform: 'translateZ(22px)' }}
          className="absolute inset-x-0 bottom-0 p-6"
        >
          <div className="flex items-end justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl text-[#F7F5F0] group-hover:text-[#DEC5A1] transition-colors">
                {occ.label}
              </h3>
              <p className="mt-1.5 text-xs text-[#D0CBC3] leading-relaxed line-clamp-2">
                {occ.tagline}
              </p>
            </div>

            <span className="shrink-0 w-9 h-9 rounded-full bg-white/10 group-hover:bg-[#C8A97E] text-[#F7F5F0] group-hover:text-[#0F0F11] group-hover:rotate-12 flex items-center justify-center transition-all duration-300">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

export default function OccasionsSection({
  selectedOccasion,
  onSelectOccasion,
}) {
  const occasions = OCCASIONS.filter((item) => item.id !== 'all');

  return (
    <section
      id="occasions"
      className="py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/5"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] mb-3">
            Curated Specialties
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F7F5F0] font-normal">
            Crafted for Every Occasion
          </h2>
        </div>
        <p className="text-sm text-[#9A958E] max-w-md leading-relaxed">
          Select an occasion below to explore our signature lighting, direction,
          and storytelling approach in the portfolio gallery.
        </p>
      </motion.div>

      {/* 6-Card 3D Tilt Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {occasions.map((occ, idx) => (
          <TiltOccasionCard
            key={occ.id}
            occ={occ}
            idx={idx}
            isActive={selectedOccasion === occ.id}
            onSelect={onSelectOccasion}
          />
        ))}
      </div>
    </section>
  );
}
