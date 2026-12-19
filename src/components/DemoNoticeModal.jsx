import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Mail,
  Phone,
  MessageCircle,
  X,
  ArrowRight,
} from "lucide-react";

export default function DemoNoticeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#0F0F11]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full rounded-3xl bg-[#18181B] border border-[#C8A97E]/40 p-7 sm:p-8 shadow-2xl shadow-black/60"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close demo notice"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[#9A958E] hover:text-[#F7F5F0] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8A97E]/15 border border-[#C8A97E]/40 text-[#DEC5A1] text-[11px] uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5 text-[#C8A97E]" />
              <span>Demo Preview</span>
            </div>

            <h3 className="font-serif text-3xl text-[#F7F5F0] mt-4 leading-tight">
              This Is a Demo Studio App
            </h3>

            <p className="mt-3 text-sm text-[#D0CBC3] leading-relaxed">
              You are viewing a frontend-only demonstration of{" "}
              <span className="text-[#F7F5F0] font-medium">
                Lumière Atelier
              </span>
              . All bookings and saved favorites are stored locally in your
              browser.
            </p>

            <p className="mt-2.5 text-xs text-[#9A958E] leading-relaxed">
              To build a custom, production-ready photography studio app with a
              live backend, online payments, and client galleries, please
              contact the developer:
            </p>

            {/* Developer Contact Card */}
            <div className="mt-5 rounded-2xl bg-[#0F0F11] border border-white/10 p-4 space-y-2.5 text-xs">
              <div className="flex items-center gap-2.5 text-[#D0CBC3]">
                <Mail className="w-4 h-4 text-[#C8A97E] shrink-0" />
                <span>nexoradigitalway@gmail.com</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#D0CBC3]">
                <Phone className="w-4 h-4 text-[#C8A97E] shrink-0" />
                <span>+94 76 649 1927</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#D0CBC3]">
                <MessageCircle className="w-4 h-4 text-[#C8A97E] shrink-0" />
                <span>WhatsApp: +94 76 649 1927 • Kandy, Sri Lanka</span>
              </div>
            </div>

            {/* Continue Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onClose}
              className="mt-6 w-full py-3.5 px-5 rounded-full bg-[#C8A97E] hover:bg-[#DEC5A1] text-[#0F0F11] text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Explore Demo App</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
