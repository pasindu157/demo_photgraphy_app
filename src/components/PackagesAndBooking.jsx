import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useSpring, useTransform } from 'framer-motion';
import {
  Check,
  Sparkles,
  Calendar,
  MapPin,
  Clock,
  CheckCircle2,
  Trash2,
  Plus,
} from 'lucide-react';
import { OCCASIONS, PACKAGES, ADDONS } from '../data/studioData';

const BOOKINGS_STORAGE_KEY = 'lumiere_studio_bookings';

function AnimatedPrice({ value }) {
  const spring = useSpring(value, { stiffness: 140, damping: 20 });
  const display = useTransform(spring, (latest) =>
    `LKR ${Math.round(latest).toLocaleString()}`
  );

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
}

export default function PackagesAndBooking({
  bookingOccasion,
  onBookingOccasionChange,
}) {
  const occasionOptions = OCCASIONS.filter((o) => o.id !== 'all');

  const [selectedPackageId, setSelectedPackageId] = useState('signature');
  const [selectedAddons, setSelectedAddons] = useState(['rush']);
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const [savedBookings, setSavedBookings] = useState(() => {
    try {
      const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [savedBookings]);

  const activePackage = useMemo(
    () => PACKAGES.find((p) => p.id === selectedPackageId) || PACKAGES[1],
    [selectedPackageId]
  );

  const activeAddonObjects = useMemo(
    () => ADDONS.filter((a) => selectedAddons.includes(a.id)),
    [selectedAddons]
  );

  const estimatedTotal = useMemo(() => {
    const addonsSum = activeAddonObjects.reduce((sum, a) => sum + a.price, 0);
    return activePackage.price + addonsSum;
  }, [activePackage, activeAddonObjects]);

  const toggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleSelectPackageCard = (pkgId) => {
    setSelectedPackageId(pkgId);
    setConfirmedBooking(null);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const occasionObj = occasionOptions.find((o) => o.id === bookingOccasion);
    const reference = `LUM-${1001 + savedBookings.length}`;

    const newBooking = {
      id: reference,
      occasion: occasionObj ? occasionObj.label : bookingOccasion,
      packageName: activePackage.name,
      addons: activeAddonObjects.map((a) => a.name),
      total: estimatedTotal,
      date: date || 'Flexible Date',
      location: location.trim() || 'Lumière Main Studio',
      clientName: clientName.trim(),
      clientEmail: clientEmail.trim(),
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString(),
    };

    setSavedBookings((prev) => [newBooking, ...prev]);
    setConfirmedBooking(newBooking);
  };

  const handleDeleteBooking = (bookingId) => {
    setSavedBookings((prev) => prev.filter((b) => b.id !== bookingId));
    if (confirmedBooking?.id === bookingId) {
      setConfirmedBooking(null);
    }
  };

  const handleResetForm = () => {
    setConfirmedBooking(null);
    setDate('');
    setLocation('');
    setNotes('');
  };

  return (
    <section
      id="packages"
      className="py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/5"
    >
      {/* Packages Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-2xl mx-auto mb-14"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] mb-3">
          Transparent Investment
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl text-[#F7F5F0] font-normal">
          Studio Packages
        </h2>
        <p className="mt-4 text-sm text-[#9A958E] leading-relaxed">
          Choose a curated session tier below, then customize add-ons and lock
          in your preferred date in our interactive booking studio.
        </p>
      </motion.div>

      {/* 3 Package Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-24">
        {PACKAGES.map((pkg, idx) => {
          const isSelected = selectedPackageId === pkg.id;

          return (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8 }}
              className={`relative h-full rounded-2xl p-7 sm:p-8 flex flex-col justify-between border transition-colors duration-300 ${
                pkg.featured
                  ? 'bg-gradient-to-b from-[#1D1B18] to-[#18181B] border-[#C8A97E]/70 shadow-xl shadow-[#C8A97E]/10'
                  : 'bg-[#18181B] border-white/10 hover:border-[#C8A97E]/40'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="selectedPackageRing"
                  transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                  className="pointer-events-none absolute -inset-[1px] rounded-2xl ring-2 ring-[#C8A97E]/75"
                />
              )}
              {pkg.featured && (
                <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#C8A97E] text-[#0F0F11] text-[10px] font-semibold uppercase tracking-wider shadow-md">
                  <Sparkles className="w-3 h-3" />
                  Most Popular
                </span>
              )}

              <div>
                <h3 className="font-serif text-3xl text-[#F7F5F0]">
                  {pkg.name}
                </h3>
                <p className="mt-2 text-xs text-[#9A958E] leading-relaxed min-h-[36px]">
                  {pkg.subtitle}
                </p>

                <div className="mt-6 pb-6 border-b border-white/10 flex items-baseline gap-2">
                  <span className="font-serif text-4xl text-[#C8A97E]">
                    LKR {pkg.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#9A958E]">
                    / {pkg.duration}
                  </span>
                </div>

                <div className="mt-5 space-y-2 text-xs text-[#D0CBC3]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#C8A97E]" />
                    <span>Turnaround: {pkg.turnaround}</span>
                  </div>
                  <div className="font-medium text-[#F7F5F0]">
                    {pkg.deliverables}
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs text-[#D0CBC3]"
                    >
                      <Check className="w-4 h-4 text-[#C8A97E] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => handleSelectPackageCard(pkg.id)}
                className={`mt-8 w-full py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#C8A97E] text-[#0F0F11]'
                    : 'bg-white/5 hover:bg-[#C8A97E] text-[#F7F5F0] hover:text-[#0F0F11] border border-white/15 hover:border-[#C8A97E]'
                }`}
              >
                {isSelected ? 'Selected in Builder' : `Select ${pkg.name}`}
              </motion.button>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Booking & Quote Builder */}
      <motion.div
        id="booking"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl bg-[#18181B] border border-white/10 p-6 sm:p-10"
      >
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] mb-2">
            Interactive Session Builder
          </p>
          <h3 className="font-serif text-3xl sm:text-4xl text-[#F7F5F0]">
            Reserve Your Photography Session
          </h3>
        </div>

        <AnimatePresence mode="wait">
          {confirmedBooking ? (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl bg-[#0F0F11] border border-[#C8A97E]/50 p-6 sm:p-10 text-center max-w-2xl mx-auto"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 18,
                  delay: 0.1,
                }}
                className="w-12 h-12 rounded-full bg-[#C8A97E]/15 text-[#C8A97E] flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle2 className="w-6 h-6" />
              </motion.div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C8A97E]">
                Reference #{confirmedBooking.id}
              </p>
              <h4 className="font-serif text-3xl text-[#F7F5F0] mt-2">
                Your Session Request Is Saved
              </h4>
              <p className="text-sm text-[#9A958E] mt-2">
                Thank you, {confirmedBooking.clientName}. Your frontend demo
                booking for{' '}
                <span className="text-[#F7F5F0]">
                  {confirmedBooking.occasion}
                </span>{' '}
                ({confirmedBooking.packageName}) is confirmed at an estimated{' '}
                <span className="text-[#C8A97E] font-medium">
                  LKR {confirmedBooking.total.toLocaleString()}
                </span>
                .
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleResetForm}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C8A97E] hover:bg-[#DEC5A1] text-[#0F0F11] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Book Another Session
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Controls */}
              <div className="lg:col-span-7 space-y-6">
                {/* Occasion & Package Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#9A958E] mb-2">
                      Occasion
                    </label>
                    <select
                      value={bookingOccasion}
                      onChange={(e) => onBookingOccasionChange(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#0F0F11] border border-white/10 focus:border-[#C8A97E] focus:outline-none text-sm text-[#F7F5F0]"
                    >
                      {occasionOptions.map((occ) => (
                        <option key={occ.id} value={occ.id}>
                          {occ.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#9A958E] mb-2">
                      Package Tier
                    </label>
                    <select
                      value={selectedPackageId}
                      onChange={(e) => setSelectedPackageId(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#0F0F11] border border-white/10 focus:border-[#C8A97E] focus:outline-none text-sm text-[#F7F5F0]"
                    >
                      {PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} (LKR {pkg.price.toLocaleString()})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Optional Add-ons */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A958E] mb-3">
                    Optional Studio Add-Ons
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ADDONS.map((addon) => {
                      const active = selectedAddons.includes(addon.id);
                      return (
                        <motion.button
                          key={addon.id}
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => toggleAddon(addon.id)}
                          className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#C8A97E]/15 border-[#C8A97E] text-[#F7F5F0]'
                              : 'bg-[#0F0F11] border-white/10 text-[#D0CBC3] hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium">
                              {addon.name}
                            </span>
                            <span className="text-xs text-[#C8A97E] font-semibold">
                              +LKR {addon.price.toLocaleString()}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#9A958E] mt-1">
                            {addon.description}
                          </p>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Date, Location, Name, Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#9A958E] mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#0F0F11] border border-white/10 focus:border-[#C8A97E] focus:outline-none text-sm text-[#F7F5F0]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#9A958E] mb-2">
                      Venue or Studio Preference
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Galle Face Hotel or Colombo 07 Studio"
                      className="w-full px-4 py-3 rounded-xl bg-[#0F0F11] border border-white/10 focus:border-[#C8A97E] focus:outline-none text-sm text-[#F7F5F0] placeholder:text-[#9A958E]/60"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#9A958E] mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Kavinda Perera"
                      className="w-full px-4 py-3 rounded-xl bg-[#0F0F11] border border-white/10 focus:border-[#C8A97E] focus:outline-none text-sm text-[#F7F5F0] placeholder:text-[#9A958E]/60"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#9A958E] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="kavinda@example.lk"
                      className="w-full px-4 py-3 rounded-xl bg-[#0F0F11] border border-white/10 focus:border-[#C8A97E] focus:outline-none text-sm text-[#F7F5F0] placeholder:text-[#9A958E]/60"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#9A958E] mb-2">
                    Moodboard / Creative Notes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your vision, wardrobe palette, or special moments..."
                    className="w-full px-4 py-3 rounded-xl bg-[#0F0F11] border border-white/10 focus:border-[#C8A97E] focus:outline-none text-sm text-[#F7F5F0] placeholder:text-[#9A958E]/60"
                  />
                </div>
              </div>

              {/* Right Live Quote Summary */}
              <div className="lg:col-span-5 rounded-2xl bg-[#0F0F11] border border-white/10 p-6 sm:p-7 sticky top-24">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C8A97E]">
                  Live Studio Quote
                </p>
                <h4 className="font-serif text-2xl text-[#F7F5F0] mt-1">
                  {activePackage.name}
                </h4>

                <div className="mt-5 space-y-3 text-xs border-b border-white/10 pb-5">
                  <div className="flex justify-between text-[#D0CBC3]">
                    <span>Base Package ({activePackage.duration})</span>
                    <span>LKR {activePackage.price.toLocaleString()}</span>
                  </div>

                  <AnimatePresence initial={false}>
                    {activeAddonObjects.map((addon) => (
                      <motion.div
                        key={addon.id}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex justify-between text-[#9A958E] overflow-hidden"
                      >
                        <span>+ {addon.name}</span>
                        <span>LKR {addon.price.toLocaleString()}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-wider text-[#9A958E]">
                    Estimated Total
                  </span>
                  <span className="font-serif text-4xl text-[#C8A97E]">
                    <AnimatedPrice value={estimatedTotal} />
                  </span>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-6 w-full py-3.5 rounded-full bg-[#C8A97E] hover:bg-[#DEC5A1] text-[#0F0F11] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Confirm Demo Booking
                </motion.button>

                <p className="mt-3 text-[11px] text-center text-[#9A958E]">
                  100% frontend demo — bookings are saved locally in your
                  browser.
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Saved Demo Bookings List */}
        {savedBookings.length > 0 && (
          <div className="mt-10 pt-8 border-t border-white/10">
            <h4 className="font-serif text-2xl text-[#F7F5F0] mb-4">
              Your Saved Demo Bookings ({savedBookings.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence initial={false}>
                {savedBookings.map((booking) => (
                  <motion.div
                    key={booking.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-xl bg-[#0F0F11] border border-white/10 p-4 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-[#C8A97E] font-semibold">
                          #{booking.id}
                        </span>
                        <span className="text-[#F7F5F0] font-medium">
                          {booking.occasion}
                        </span>
                      </div>
                      <p className="text-[#D0CBC3]">
                        {booking.packageName} •{' '}
                        <span className="text-[#C8A97E]">
                          LKR {booking.total.toLocaleString()}
                        </span>
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#9A958E] pt-1">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3 text-[#C8A97E]" />
                          {booking.date}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#C8A97E]" />
                          {booking.location}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteBooking(booking.id)}
                      aria-label="Remove saved booking"
                      className="p-2 rounded-lg text-[#9A958E] hover:text-red-400 hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
