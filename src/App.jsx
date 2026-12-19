import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OccasionsSection from './components/OccasionsSection';
import PortfolioGallery from './components/PortfolioGallery';
import PackagesAndBooking from './components/PackagesAndBooking';
import TestimonialsAndFooter from './components/TestimonialsAndFooter';
import DemoNoticeModal from './components/DemoNoticeModal';
import CursorGlow from './components/CursorGlow';

const FAVORITES_STORAGE_KEY = 'lumiere_studio_favorites';

export default function App() {
  const [selectedOccasion, setSelectedOccasion] = useState('all');
  const [bookingOccasion, setBookingOccasion] = useState('weddings');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(true);
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [favorites]);

  const handleToggleFavorite = (photoId) => {
    setFavorites((prev) =>
      prev.includes(photoId)
        ? prev.filter((id) => id !== photoId)
        : [...prev, photoId]
    );
  };

  const handleSelectOccasion = (occasionId) => {
    setSelectedOccasion(occasionId);
    setShowFavoritesOnly(false);
    const portfolioEl = document.getElementById('portfolio');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleFavoritesView = () => {
    setShowFavoritesOnly((prev) => !prev);
    const portfolioEl = document.getElementById('portfolio');
    if (portfolioEl) {
      portfolioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBookClick = (occasionId) => {
    if (typeof occasionId === 'string' && occasionId !== 'all') {
      setBookingOccasion(occasionId);
    }
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0F0F11] text-[#F7F5F0] overflow-x-clip">
        <CursorGlow />
        <Navbar
        favoritesCount={favorites.length}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavoritesView={handleToggleFavoritesView}
        onBookClick={() => handleBookClick()}
      />

      <main>
        <Hero
          onSelectOccasion={handleSelectOccasion}
          onBookClick={() => handleBookClick()}
        />

        <OccasionsSection
          selectedOccasion={selectedOccasion}
          onSelectOccasion={handleSelectOccasion}
        />

        <PortfolioGallery
          selectedOccasion={selectedOccasion}
          onSelectOccasion={setSelectedOccasion}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          showFavoritesOnly={showFavoritesOnly}
          onToggleFavoritesView={() => setShowFavoritesOnly((prev) => !prev)}
          onBookOccasion={handleBookClick}
        />

        <PackagesAndBooking
          bookingOccasion={bookingOccasion}
          onBookingOccasionChange={setBookingOccasion}
        />

        <TestimonialsAndFooter />
      </main>

      <DemoNoticeModal
        isOpen={showDemoModal}
        onClose={() => setShowDemoModal(false)}
      />
      </div>
    </MotionConfig>
  );
}
