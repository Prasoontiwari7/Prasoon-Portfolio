import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, X } from 'lucide-react';
import { CONTACT_EMAIL, COVER_LETTER_MODAL_EVENT } from '../lib/profile';

export default function CoverLetterModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener(COVER_LETTER_MODAL_EVENT, handleOpen);
    return () => window.removeEventListener(COVER_LETTER_MODAL_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 lg:p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            type="button"
            aria-label="Close cover letter"
            className="absolute inset-0 bg-black/70 backdrop-blur-xl"
            onClick={() => setIsOpen(false)}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cover-letter-title"
            className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0A] shadow-2xl"
            initial={{ y: 30, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 15, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close cover letter"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white/70 transition-all hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="max-h-[90vh] overflow-y-auto scrollbar-hide" data-lenis-prevent="true">
              <header className="border-b border-white/10 bg-[#111111] px-8 py-10 md:px-12">
                <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#D4F87A]">A note from Prasoon</p>
                <h2 id="cover-letter-title" className="text-4xl text-[#FAFAFA] md:text-5xl" style={{ fontFamily: 'var(--font-display)' }}>
                  Cover Letter
                </h2>
                <p className="mt-3 text-sm uppercase tracking-[0.16em] text-white/50">
                  Software Development · Applied AI · Cloud
                </p>
              </header>

              <article className="space-y-5 px-8 py-8 text-sm leading-7 text-white/75 md:px-12 md:py-10 md:text-base">
                <p className="text-white">Dear Hiring Team,</p>
                <p>
                  I’m Prasoon Tiwari, a third-year Computer Science Engineering student at Jaypee University of Engineering and Technology, where I maintain a CGPA of 8.5/10. I’m focused on software development, natural language processing, machine learning, full-stack applications, and AWS cloud systems. I enjoy carrying an idea from early experiments through to a reliable product.
                </p>
                <p>
                  During my six-month Data Scientist internship at Shyara Tech Solutions, I delivered two production applications end-to-end: an AI-powered financial dashboard and a video-rendering platform. I owned backend logic, APIs, and UI/UX design, and worked with Python, SQL, Pandas, and NumPy to prepare data, build machine-learning features, and create business dashboards.
                </p>
                <p>
                  My projects reflect the way I like to build. FinTrack uses a fine-tuned MuRIL model to understand Hinglish expense messages and connects the experience to WhatsApp and SMS. I also built an online examination platform with server-side grading and real-time proctoring, and AnnSetu, a serverless food-rescue platform that connects donors, NGOs, and volunteers using AWS services.
                </p>
                <p>
                  I’m looking for an opportunity in software development, full-stack engineering, or applied AI and machine learning. I bring hands-on experience across models, APIs, interfaces, and cloud deployment, along with curiosity and a practical approach to solving real problems. I would welcome a conversation about how I could contribute to your team.
                </p>
                <p>Thank you for your consideration.</p>
                <p className="pt-2 text-white">
                  Sincerely,<br />
                  <span className="text-[#D4F87A]">Prasoon Tiwari</span>
                </p>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D4F87A]/30 bg-[#D4F87A]/10 px-5 py-3 text-xs font-medium uppercase tracking-widest text-[#D4F87A] transition-colors hover:bg-[#D4F87A]/20"
                >
                  <Mail className="h-4 w-4" />
                  Contact Prasoon
                </a>
              </article>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
