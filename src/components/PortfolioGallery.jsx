import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  MapPin,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Maximize2,
} from 'lucide-react';
import { GALLERY_PHOTOS, OCCASIONS } from '../data/studioData';

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? 70 : -70,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    x: dir > 0 ? -70 : 70,
    opacity: 0,
    scale: 0.97,
    transition: { duration: 0.22, ease: 'easeIn' },
  }),
};

export default function PortfolioGallery({
  selectedOccasion,
  onSelectOccasion,
  favorites,
  onToggleFavorite,
  showFavoritesOnly,
  onToggleFavoritesView,
  onBookOccasion,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activePhotoId, setActivePhotoId] = useState(null);
  const [slideDirection, setSlideDirection] = useState(1);

  const filteredPhotos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return GALLERY_PHOTOS.filter((photo) => {
      if (showFavoritesOnly && !favorites.includes(photo.id)) {
        return false;
      }
      if (selectedOccasion !== 'all' && photo.occasion !== selectedOccasion) {
        return false;
      }
      if (!query) return true;

      return (
        photo.title.toLowerCase().includes(query) ||
        photo.location.toLowerCase().includes(query) ||
        photo.camera.toLowerCase().includes(query) ||
        photo.occasionLabel.toLowerCase().includes(query)
      );
    });
  }, [selectedOccasion, searchQuery, showFavoritesOnly, favorites]);

  const activeIndex = useMemo(
    () => filteredPhotos.findIndex((p) => p.id === activePhotoId),
    [filteredPhotos, activePhotoId]
  );

  const activePhoto = activeIndex >= 0 ? filteredPhotos[activeIndex] : null;

  const handlePrev = () => {
    if (filteredPhotos.length === 0) return;
    setSlideDirection(-1);
    const prevIndex =
      (activeIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setActivePhotoId(filteredPhotos[prevIndex].id);
  };

  const handleNext = () => {
    if (filteredPhotos.length === 0) return;
    setSlideDirection(1);
    const nextIndex = (activeIndex + 1) % filteredPhotos.length;
    setActivePhotoId(filteredPhotos[nextIndex].id);
  };

  useEffect(() => {
    if (!activePhoto) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActivePhotoId(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleResetFilters = () => {
    setSearchQuery('');
    onSelectOccasion('all');
    if (showFavoritesOnly) onToggleFavoritesView();
  };

  return (
    <section
      id="portfolio"
      className="py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/5"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] mb-3">
            Selected Works
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F7F5F0] font-normal">
            Studio Portfolio
          </h2>
        </div>

        {/* Search + Saved Filter */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:flex-initial sm:w-72">
            <Search className="w-4 h-4 text-[#9A958E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, location, lens..."
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-[#18181B] border border-white/10 focus:border-[#C8A97E] focus:outline-none text-xs text-[#F7F5F0] placeholder:text-[#9A958E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9A958E] hover:text-[#F7F5F0] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onToggleFavoritesView}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
              showFavoritesOnly
                ? 'bg-[#C8A97E] border-[#C8A97E] text-[#0F0F11]'
                : 'bg-[#18181B] border-white/10 text-[#F7F5F0] hover:border-[#C8A97E]/60'
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                showFavoritesOnly ? 'fill-[#0F0F11]' : 'text-[#C8A97E]'
              }`}
            />
            <span>Saved ({favorites.length})</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Shared-Element Morphing Category Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-10">
        {OCCASIONS.map((occ) => {
          const isActive = selectedOccasion === occ.id;
          return (
            <button
              key={occ.id}
              type="button"
              onClick={() => onSelectOccasion(occ.id)}
              className={`relative px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                isActive
                  ? 'text-[#0F0F11] border-transparent'
                  : 'bg-[#18181B] text-[#D0CBC3] border-white/10 hover:border-[#C8A97E]/50 hover:text-[#F7F5F0]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeOccasionPill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#C8A97E]"
                />
              )}
              <span className="relative z-10">{occ.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Layout Gallery Grid */}
      {filteredPhotos.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-white/10 bg-[#18181B]/60 py-16 px-6 text-center"
        >
          <p className="font-serif text-2xl text-[#F7F5F0]">
            No matching photographs found
          </p>
          <p className="text-sm text-[#9A958E] mt-2">
            {showFavoritesOnly && favorites.length === 0
              ? 'Tap the heart icon on any photograph to save your favorites here.'
              : 'Try adjusting your occasion filter or search keyword.'}
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-6 px-5 py-2.5 rounded-full bg-[#C8A97E] hover:bg-[#DEC5A1] text-[#0F0F11] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </motion.div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, idx) => {
              const isFav = favorites.includes(photo.id);

              return (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{
                    layout: { type: 'spring', stiffness: 200, damping: 26 },
                    duration: 0.45,
                    delay: Math.min(idx * 0.035, 0.22),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -6 }}
                  onClick={() => {
                    setSlideDirection(1);
                    setActivePhotoId(photo.id);
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSlideDirection(1);
                      setActivePhotoId(photo.id);
                    }
                  }}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#18181B] border border-white/10 hover:border-[#C8A97E]/60 hover:shadow-2xl hover:shadow-[#C8A97E]/10 transition-colors duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C8A97E]"
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F11] via-[#0F0F11]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  {/* Top Actions */}
                  <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#0F0F11]/70 backdrop-blur-md border border-white/10 text-[10px] uppercase tracking-wider text-[#DEC5A1]">
                      {photo.occasionLabel}
                    </span>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.78 }}
                      aria-label={
                        isFav ? 'Remove from favorites' : 'Save to favorites'
                      }
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(photo.id);
                      }}
                      className={`w-9 h-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-colors cursor-pointer ${
                        isFav
                          ? 'bg-[#C8A97E] border-[#C8A97E] text-[#0F0F11]'
                          : 'bg-[#0F0F11]/70 border-white/15 text-[#F7F5F0] hover:border-[#C8A97E]'
                      }`}
                    >
                      <motion.span
                        key={isFav ? 'saved' : 'unsaved'}
                        initial={{ scale: 0.6 }}
                        animate={{ scale: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 450,
                          damping: 14,
                        }}
                      >
                        <Heart
                          className={`w-4 h-4 ${isFav ? 'fill-[#0F0F11]' : ''}`}
                        />
                      </motion.span>
                    </motion.button>
                  </div>

                  {/* Bottom Caption */}
                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-serif text-2xl text-[#F7F5F0]">
                        {photo.title}
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#D0CBC3]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#C8A97E]" />
                          {photo.location}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#9A958E]">
                          <Camera className="w-3 h-3 text-[#C8A97E]" />
                          {photo.camera}
                        </span>
                      </div>
                    </div>

                    <span className="shrink-0 w-8 h-8 rounded-full bg-white/10 text-[#F7F5F0] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Directional Animated Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-50 bg-[#0F0F11]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setActivePhotoId(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-5xl w-full bg-[#18181B] border border-white/10 rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActivePhotoId(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#0F0F11]/80 border border-white/15 text-[#F7F5F0] hover:border-[#C8A97E] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Image Side with Directional Slide & Filmstrip */}
              <div className="lg:col-span-8 relative bg-[#0F0F11] flex flex-col justify-between min-h-[340px] max-h-[82vh] overflow-hidden">
                <div className="relative flex-1 flex items-center justify-center overflow-hidden p-2">
                  <AnimatePresence mode="wait" custom={slideDirection}>
                    <motion.img
                      key={activePhoto.id}
                      custom={slideDirection}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      src={activePhoto.image}
                      alt={activePhoto.title}
                      className="w-full h-full max-h-[64vh] object-contain"
                    />
                  </AnimatePresence>

                  {filteredPhotos.length > 1 && (
                    <>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={handlePrev}
                        aria-label="Previous photo"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F0F11]/75 border border-white/15 text-[#F7F5F0] hover:border-[#C8A97E] flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </motion.button>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                        onClick={handleNext}
                        aria-label="Next photo"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#0F0F11]/75 border border-white/15 text-[#F7F5F0] hover:border-[#C8A97E] flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </motion.button>
                    </>
                  )}
                </div>

                {/* Interactive Filmstrip Thumbnail Bar */}
                {filteredPhotos.length > 1 && (
                  <div className="border-t border-white/10 bg-[#121215]/90 px-4 py-2.5 flex items-center gap-2 overflow-x-auto">
                    {filteredPhotos.map((thumb, tIdx) => {
                      const isCurrent = thumb.id === activePhoto.id;
                      return (
                        <button
                          key={thumb.id}
                          type="button"
                          onClick={() => {
                            setSlideDirection(tIdx > activeIndex ? 1 : -1);
                            setActivePhotoId(thumb.id);
                          }}
                          className="relative shrink-0 w-12 h-12 rounded-lg overflow-hidden cursor-pointer focus:outline-none"
                        >
                          <img
                            src={thumb.image}
                            alt={thumb.title}
                            className={`w-full h-full object-cover transition-opacity ${
                              isCurrent ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                            }`}
                          />
                          {isCurrent && (
                            <motion.span
                              layoutId="activeFilmstripThumb"
                              transition={{
                                type: 'spring',
                                stiffness: 360,
                                damping: 28,
                              }}
                              className="absolute inset-0 rounded-lg ring-2 ring-inset ring-[#C8A97E]"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Metadata Side */}
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#C8A97E]/15 border border-[#C8A97E]/40 text-[11px] uppercase tracking-wider text-[#DEC5A1]">
                    {activePhoto.occasionLabel}
                  </span>

                  <h3 className="font-serif text-3xl text-[#F7F5F0] mt-4">
                    {activePhoto.title}
                  </h3>

                  <div className="mt-6 space-y-3 text-sm text-[#D0CBC3]">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#C8A97E]" />
                      <span>{activePhoto.location}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Camera className="w-4 h-4 text-[#C8A97E]" />
                      <span>{activePhoto.camera}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-6 border-t border-white/10">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onToggleFavorite(activePhoto.id)}
                    className={`w-full py-2.5 px-4 rounded-full text-xs font-medium border flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      favorites.includes(activePhoto.id)
                        ? 'bg-[#C8A97E]/20 border-[#C8A97E] text-[#DEC5A1]'
                        : 'bg-white/5 border-white/15 text-[#F7F5F0] hover:border-[#C8A97E]/60'
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        favorites.includes(activePhoto.id)
                          ? 'fill-[#C8A97E] text-[#C8A97E]'
                          : ''
                      }`}
                    />
                    <span>
                      {favorites.includes(activePhoto.id)
                        ? 'Saved to Favorites'
                        : 'Save to Favorites'}
                    </span>
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      const occasionId = activePhoto.occasion;
                      setActivePhotoId(null);
                      onBookOccasion?.(occasionId);
                    }}
                    className="w-full py-3 px-4 rounded-full bg-[#C8A97E] hover:bg-[#DEC5A1] text-[#0F0F11] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Similar Shoot</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
