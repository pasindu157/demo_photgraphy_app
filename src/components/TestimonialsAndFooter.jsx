import { motion } from 'framer-motion';
import {
  Quote,
  Star,
  Aperture,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
} from 'lucide-react';
import { TESTIMONIALS } from '../data/studioData';

export default function TestimonialsAndFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Client Testimonials */}
      <section
        id="reviews"
        className="py-24 px-5 sm:px-8 max-w-7xl mx-auto border-t border-white/5"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#C8A97E] mb-3">
            Client Stories
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#F7F5F0] font-normal">
            Words from Our Clients
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="h-full rounded-2xl bg-[#18181B] border border-white/10 p-7 flex flex-col justify-between hover:border-[#C8A97E]/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <Quote className="w-6 h-6 text-[#C8A97E]/70" />
                  <div className="flex items-center gap-0.5 text-[#C8A97E]">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#C8A97E]"
                      />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-[#D0CBC3] leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10">
                <p className="font-serif text-xl text-[#F7F5F0]">
                  {item.author}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-[#9A958E] mt-0.5">
                  {item.occasion}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Studio Footer */}
      <footer className="border-t border-white/10 bg-[#0B0B0D]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="w-9 h-9 rounded-full border border-[#C8A97E]/40 bg-[#C8A97E]/10 flex items-center justify-center text-[#C8A97E]">
                <Aperture className="w-4 h-4" />
              </span>
              <div>
                <span className="font-serif text-xl text-[#F7F5F0] block leading-tight">
                  Lumière Atelier
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A958E] block">
                  Photography Studio
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs text-[#9A958E] leading-relaxed max-w-sm">
              A boutique photography studio crafting editorial, candid, and
              commercial imagery for every milestone — from intimate portraits
              to grand celebrations.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <p className="uppercase tracking-[0.2em] text-[#C8A97E] font-medium">
              Explore
            </p>
            <ul className="space-y-2 text-[#9A958E]">
              <li>
                <a
                  href="#occasions"
                  className="hover:text-[#F7F5F0] transition-colors"
                >
                  Occasions
                </a>
              </li>
              <li>
                <a
                  href="#portfolio"
                  className="hover:text-[#F7F5F0] transition-colors"
                >
                  Portfolio Gallery
                </a>
              </li>
              <li>
                <a
                  href="#packages"
                  className="hover:text-[#F7F5F0] transition-colors"
                >
                  Studio Packages
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  className="hover:text-[#F7F5F0] transition-colors"
                >
                  Session Builder
                </a>
              </li>
            </ul>
          </div>

          {/* Studio Info */}
          <div className="md:col-span-4 space-y-3 text-xs text-[#9A958E]">
            <p className="uppercase tracking-[0.2em] text-[#C8A97E] font-medium">
              Studio &amp; Hours
            </p>
            <div className="space-y-2">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C8A97E]" />
                <span>42 Ward Place, Cinnamon Gardens, Colombo 07 • Tue–Sun, 9am–7pm</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C8A97E]" />
                <span>hello@lumiereatelier.lk</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C8A97E]" />
                <span>+94 11 268 4920</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#9A958E]">
            <span>
              &copy; {new Date().getFullYear()} Lumière Atelier. Frontend-Only
              Demo Experience.
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-[#C8A97E] hover:text-[#DEC5A1] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
