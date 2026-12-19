import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Aperture, Heart, Menu, X, Calendar } from 'lucide-react';

export default function Navbar({
  favoritesCount = 0,
  showFavoritesOnly = false,
  onToggleFavoritesView,
  onBookClick,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const navLinks = [
    { label: 'Occasions', href: '#occasions' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Packages', href: '#packages' },
    { label: 'Reviews', href: '#reviews' },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[#0F0F11]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <motion.span
            whileHover={{ rotate: 90 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="w-9 h-9 rounded-full border border-[#C8A97E]/40 bg-[#C8A97E]/10 flex items-center justify-center text-[#C8A97E] group-hover:bg-[#C8A97E] group-hover:text-[#0F0F11] transition-colors"
          >
            <Aperture className="w-4 h-4" />
          </motion.span>
          <div className="leading-tight">
            <span className="font-serif text-xl tracking-wide text-[#F7F5F0] block">
              Lumière Atelier
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A958E] block">
              Photography Studio
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-[#9A958E]">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#F7F5F0] transition-colors tracking-wide group"
            >
              {link.label}
              <span className="absolute left-0 bottom-0 w-0 h-[1px] bg-[#C8A97E] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onToggleFavoritesView}
            title="Toggle saved favorites in portfolio"
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
              showFavoritesOnly
                ? 'bg-[#C8A97E]/20 border-[#C8A97E] text-[#DEC5A1]'
                : 'bg-white/5 border-white/10 text-[#F7F5F0] hover:border-[#C8A97E]/50'
            }`}
          >
            <motion.span
              key={favoritesCount}
              initial={{ scale: 1.35 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="inline-flex"
            >
              <Heart
                className={`w-3.5 h-3.5 ${
                  favoritesCount > 0 ? 'fill-[#C8A97E] text-[#C8A97E]' : ''
                }`}
              />
            </motion.span>
            <span>Saved ({favoritesCount})</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onBookClick}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C8A97E] hover:bg-[#DEC5A1] text-[#0F0F11] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book Session</span>
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden p-2 rounded-lg text-[#F7F5F0] hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Animated Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-gradient-to-r from-[#C8A97E]/40 via-[#C8A97E] to-[#DEC5A1] origin-left"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[#18181B] border-b border-white/10"
          >
            <div className="px-5 py-5 space-y-4">
              <div className="flex flex-col space-y-3 text-sm">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="text-[#F7F5F0] hover:text-[#C8A97E] py-1 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onToggleFavoritesView?.();
                    setMobileOpen(false);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-xs border border-white/15 text-[#F7F5F0] cursor-pointer"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      favoritesCount > 0 ? 'fill-[#C8A97E] text-[#C8A97E]' : ''
                    }`}
                  />
                  <span>Saved ({favoritesCount})</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onBookClick?.();
                    setMobileOpen(false);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#C8A97E] text-[#0F0F11] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Book Session
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
