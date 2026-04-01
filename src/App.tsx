/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  Smile, 
  Frown, 
  Meh, 
  SmilePlus, 
  Angry, 
  Send, 
  CheckCircle2,
  MapPin,
  Phone,
  Instagram,
  Facebook,
  Twitter,
  Linkedin
} from 'lucide-react';

const ratings = [
  { id: 1, icon: Angry, label: 'Very Dissatisfied', color: 'text-red-500', bg: 'bg-red-100' },
  { id: 2, icon: Frown, label: 'Dissatisfied', color: 'text-orange-500', bg: 'bg-orange-100' },
  { id: 3, icon: Meh, label: 'Neutral', color: 'text-yellow-500', bg: 'bg-yellow-100' },
  { id: 4, icon: Smile, label: 'Satisfied', color: 'text-emerald-500', bg: 'bg-emerald-100' },
  { id: 5, icon: SmilePlus, label: 'Very Satisfied', color: 'text-teal-600', bg: 'bg-teal-100' },
];

export default function App() {
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (selectedRating === null) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#2C2C2C] font-sans selection:bg-[#E5D5C5]">
      {/* Navigation / Header */}
      <nav className="px-6 py-8 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex flex-col">
          <h1 className="text-2xl md:text-3xl font-serif tracking-widest uppercase text-[#5A5A40]">
            Allure
          </h1>
          <span className="text-[10px] tracking-[0.3em] uppercase opacity-60 -mt-1 ml-0.5">
            Day Spa & Wellness
          </span>
        </div>
        <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest font-medium opacity-70">
          <a href="#" className="hover:text-[#5A5A40] transition-colors">Services</a>
          <a href="#" className="hover:text-[#5A5A40] transition-colors">About</a>
          <a href="#" className="hover:text-[#5A5A40] transition-colors">Contact</a>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#FAF9F6] rounded-[2.5rem] shadow-xl shadow-[#5A5A40]/5 border border-[#E5D5C5] p-8 md:p-16"
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-serif text-[#5A5A40] mb-4">
                  How was your experience today?
                </h2>
                <p className="text-[#6B6B6B] max-w-md mx-auto leading-relaxed">
                  Your feedback helps us refine our sanctuary of relaxation. Please let us know how we served you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-12">
                {/* Rating Icons */}
                <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                  {ratings.map((rating) => {
                    const Icon = rating.icon;
                    const isSelected = selectedRating === rating.id;
                    return (
                      <button
                        key={rating.id}
                        type="button"
                        onClick={() => setSelectedRating(rating.id)}
                        className={`group relative flex flex-col items-center transition-all duration-300 ${
                          isSelected ? 'scale-110' : 'hover:scale-105 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <div className={`w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isSelected ? `${rating.bg} shadow-inner` : 'bg-white shadow-sm'
                        }`}>
                          <Icon className={`w-8 h-8 md:w-10 md:h-10 transition-colors duration-300 ${rating.color}`} />
                        </div>
                        <span className={`mt-3 text-[10px] uppercase tracking-widest font-bold transition-colors duration-300 ${
                          isSelected ? 'text-[#5A5A40]' : 'text-[#8E8E8E]'
                        }`}>
                          {rating.label}
                        </span>
                        {isSelected && (
                          <motion.div
                            layoutId="active-glow"
                            className="absolute -inset-2 rounded-full border-2 border-[#5A5A40]/20 opacity-50"
                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Comment Area */}
                <div className="space-y-4">
                  <label htmlFor="comment" className="block text-[11px] uppercase tracking-[0.2em] font-bold text-[#5A5A40]">
                    Additional Comments (Optional)
                  </label>
                  <textarea
                    id="comment"
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us more about your visit..."
                    className="w-full bg-white border border-[#E5D5C5] rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 focus:border-[#5A5A40]/30 transition-all resize-none placeholder:text-[#C0C0C0]"
                  />
                </div>

                {/* Submit Button */}
                <div className="flex justify-center pt-4">
                  <button
                    type="submit"
                    disabled={selectedRating === null || isSubmitting}
                    className={`
                      relative overflow-hidden px-12 py-4 rounded-full font-serif text-lg tracking-wide transition-all duration-500
                      ${selectedRating === null 
                        ? 'bg-[#E5D5C5] text-[#8E8E8E] cursor-not-allowed' 
                        : 'bg-[#5A5A40] text-white hover:bg-[#4A4A30] shadow-lg hover:shadow-xl active:scale-95'}
                    `}
                  >
                    <span className={`flex items-center gap-2 ${isSubmitting ? 'opacity-0' : 'opacity-100'}`}>
                      Submit Feedback <Send className="w-4 h-4" />
                    </span>
                    {isSubmitting && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      </div>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", damping: 20, stiffness: 100 }}
              className="bg-[#FAF9F6] rounded-[2.5rem] shadow-xl border border-[#E5D5C5] p-12 md:p-24 text-center"
            >
              <div className="mb-8 flex justify-center">
                <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500" />
                </div>
              </div>
              <h2 className="text-4xl font-serif text-[#5A5A40] mb-6">Thank You</h2>
              <p className="text-[#6B6B6B] max-w-md mx-auto leading-relaxed mb-12">
                Your feedback has been received. We appreciate you taking the time to help us improve the Allure experience.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setSelectedRating(null);
                  setComment('');
                }}
                className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#5A5A40] hover:underline underline-offset-8 transition-all"
              >
                Submit another response
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Info */}
        <footer className="mt-24 pt-12 border-t border-[#E5D5C5] grid grid-cols-1 md:grid-cols-3 gap-12 text-[#6B6B6B]">
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-widest font-bold text-[#5A5A40]">Visit Us</h4>
            <p className="text-sm flex items-start gap-2">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
              123 Serenity Lane, <br />
              Wellness District, NY 10001
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-widest font-bold text-[#5A5A40]">Contact</h4>
            <p className="text-sm flex items-center gap-2">
              <Phone className="w-4 h-4" />
              (555) 123-4567
            </p>
            <p className="text-sm">hello@alluredayspa.com</p>
          </div>
          <div className="space-y-4">
            <h4 className="text-[11px] uppercase tracking-widest font-bold text-[#5A5A40]">Follow Us</h4>
            <div className="flex gap-5">
              <a href="#" className="hover:text-[#5A5A40] transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[#5A5A40] transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[#5A5A40] transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-[#5A5A40] transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>
        </footer>
      </main>

      {/* Decorative Background Elements */}
      <div className="fixed top-0 right-0 -z-10 w-[50vw] h-[50vw] bg-[#E5D5C5] rounded-full blur-[120px] opacity-40 translate-x-1/4 -translate-y-1/4" />
      <div className="fixed bottom-0 left-0 -z-10 w-[40vw] h-[40vw] bg-[#5A5A40] rounded-full blur-[100px] opacity-10 -translate-x-1/4 translate-y-1/4" />
    </div>
  );
}
