import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_LOCATION,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  PROFILE_LINKS,
} from '../lib/profile';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 lg:p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Blurred backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xl"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            className="relative w-full max-w-4xl max-h-[90vh] bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-black/40 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto scrollbar-hide" data-lenis-prevent="true">
              {/* Picture & Header */}
              <div className="relative w-full bg-[#111111] border-b border-white/10 p-8 md:p-12 flex flex-col md:flex-row items-center md:items-end gap-8">
                {/* Portrait Image */}
                <div className="shrink-0">
                  <img
                    src="/images/prasoon-profile.jpg"
                    alt="Prasoon Tiwari"
                    className="w-40 md:w-52 h-auto rounded-xl border-4 border-[#0A0A0A] shadow-2xl object-cover"
                    onError={(e) => {
                      // Fallback if image not found yet
                      (e.target as HTMLImageElement).src = '/images/hero-mountains.jpg';
                    }}
                  />
                </div>
                {/* Title & Role */}
                <div className="text-center md:text-left pb-2">
                  <h1 className="text-4xl md:text-6xl text-[#FAFAFA] mb-2" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.02em' }}>
                    PRASOON TIWARI
                  </h1>
                  <p className="text-[#D4F87A] text-sm tracking-widest uppercase" style={{ fontFamily: 'var(--font-body)' }}>
                    Computer Science Student | Software Developer | NLP & Machine Learning | AWS
                  </p>
                </div>
              </div>

              {/* Resume Body */}
              <div className="p-8 md:p-12 pt-8 text-[#FAFAFA]/80 space-y-12" style={{ fontFamily: 'var(--font-body)', lineHeight: 1.7 }}>
                
                {/* Contact Info */}
                <div className="flex flex-wrap gap-4 text-sm text-[#888888]">
                  <span>{CONTACT_LOCATION}</span>
                  <span>|</span>
                  <a href={CONTACT_PHONE_HREF} className="inline-flex items-center gap-1.5 hover:text-[#D4F87A] transition-colors">
                    <Phone className="h-3.5 w-3.5" />
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                  <span>|</span>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-1.5 hover:text-[#D4F87A] transition-colors">
                    <Mail className="h-3.5 w-3.5" />
                    {CONTACT_EMAIL}
                  </a>
                  <span>|</span>
                  <a href={PROFILE_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#D4F87A] transition-colors">
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                  <span>|</span>
                  <a href={PROFILE_LINKS.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#D4F87A] transition-colors">
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <span>|</span>
                  </div>

                <hr className="border-white/10" />

                {/* Professional Summary */}
                <section>
                  <h2 className="text-xl text-[#FAFAFA] tracking-widest uppercase mb-4 font-semibold">Professional Summary</h2>
                  <p>
                    Third-year Computer Science Engineering student at Jaypee University of Engineering and Technology with a CGPA of 8.5/10. Focused on natural language processing, machine learning, full-stack development, and AWS serverless applications. Built a fine-tuned multilingual transformer classifier and contributed to two production applications during a Data Scientist internship.
                  </p>
                </section>

                <hr className="border-white/10" />

                {/* Education */}
                <section>
                  <h2 className="text-xl text-[#FAFAFA] tracking-widest uppercase mb-6 font-semibold">Education</h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg text-[#D4F87A] font-medium">B.Tech - Computer Science Engineering</h3>
                      <p className="text-white/60">Jaypee University of Engineering and Technology | 2024-2028 (expected) | Currently in 3rd year | CGPA: 8.5/10</p>
                    </div>
                  </div>
                </section>

                <hr className="border-white/10" />

                {/* Experience */}
                <section>
                  <h2 className="text-xl text-[#FAFAFA] tracking-widest uppercase mb-6 font-semibold">Experience</h2>
                  <div className="space-y-8">
                    <div>
                      <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
                        <h3 className="text-lg text-[#D4F87A] font-medium">Data Scientist Intern</h3>
                        <span className="text-white/50 text-sm">Shyara Tech Solutions Pvt. Ltd. | Jan 2026 - Jun 2026</span>
                      </div>
                      <ul className="list-disc pl-5 space-y-2 text-white/80">
                        <li>Delivered two production applications end-to-end: an AI-powered financial dashboard and a video-rendering platform, owning backend logic, APIs, and UI/UX design.</li>
                        <li>Cleaned and preprocessed data with Python, SQL, Pandas, and NumPy; built machine-learning features and created dashboards for business decisions.</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <hr className="border-white/10" />

                {/* Technical Skills */}
                <section>
                  <h2 className="text-xl text-[#FAFAFA] tracking-widest uppercase mb-6 font-semibold">Technical Skills</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-[#D4F87A] mb-1">Languages</h3>
                      <p>Python, Java, JavaScript, TypeScript, C, C++, SQL, Kotlin</p>
                    </div>
                    <div>
                      <h3 className="text-[#D4F87A] mb-1">AWS and Cloud</h3>
                      <p>AWS Lambda, API Gateway, DynamoDB, Cognito, Step Functions, Amplify, SAM, CloudFormation, S3</p>
                    </div>
                    <div>
                      <h3 className="text-[#D4F87A] mb-1">AI, ML and NLP</h3>
                      <p>Natural Language Processing, machine learning, BERT, MuRIL, text classification, PyTorch, Hugging Face Transformers, Pandas, NumPy</p>
                    </div>
                    <div>
                      <h3 className="text-[#D4F87A] mb-1">Backend and Web</h3>
                      <p>FastAPI, Node.js, Express.js, React.js, Vite, REST APIs, JWT, MongoDB, Firebase, Socket.IO, HTML5, CSS3, Tailwind CSS</p>
                    </div>
                    <div>
                      <h3 className="text-[#D4F87A] mb-1">Tools</h3>
                      <p>Twilio WhatsApp API, Git, GitHub, Postman, ngrok, FFmpeg, VS Code, Android Studio</p>
                    </div>
                  </div>
                </section>

                <hr className="border-white/10" />

                {/* Projects */}
                <section>
                  <h2 className="text-xl text-[#FAFAFA] tracking-widest uppercase mb-6 font-semibold">Projects</h2>
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-lg text-[#FAFAFA] font-medium">FinTrack | AI Expense Tracker with MuRIL NLP and WhatsApp Automation</h3>
                      <p className="text-[#D4F87A] text-sm mb-2">Python, PyTorch, Hugging Face, FastAPI, Node.js, MongoDB, Twilio</p>
                      <ul className="list-disc pl-5 space-y-1 text-white/80">
                        <li>Built a WhatsApp and SMS expense tracker that logs income and expenses from Hinglish messages with a fine-tuned MuRIL model for transaction type and 15 expense categories.</li>
                        <li>Combined rule-based keyword matching, transformer classification, and regex extraction in an API-key protected FastAPI service connected to a Node.js/Express backend and Twilio webhook.</li>
                      </ul>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <a href="https://github.com/Prasoontiwari7/fintrack" target="_blank" rel="noopener noreferrer" className="text-[#D4F87A] hover:text-white transition-colors">Source</a>
                        <a href="https://minor1-pearl.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#D4F87A] hover:text-white transition-colors">Live demo</a>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg text-[#FAFAFA] font-medium">exam.com | Online Examination and Proctoring Platform</h3>
                      <p className="text-[#D4F87A] text-sm mb-2">React, TypeScript, Node.js, MongoDB, Firebase, Socket.IO</p>
                      <p className="text-white/80">Built a full-stack examination platform with server-side grading, CSV/PDF exports, real-time proctoring through Socket.IO and WebRTC, and token-based authentication.</p>
                      <a href="https://proc-torly-4yl.vercel.app" target="_blank" rel="noopener noreferrer" className="text-[#D4F87A] hover:text-white transition-colors">Live demo</a>
                    </div>
                    <div>
                      <h3 className="text-lg text-[#FAFAFA] font-medium">AnnSetu | Serverless Food Rescue Platform</h3>
                      <p className="text-[#D4F87A] text-sm mb-2">React, Vite, AWS Lambda, API Gateway, DynamoDB, Cognito, Step Functions, Amplify, SAM</p>
                      <ul className="list-disc pl-5 space-y-1 text-white/80">
                        <li>Connected food donors, NGOs, and volunteers with donation posting, claiming, delivery, and status tracking.</li>
                        <li>Built AWS serverless APIs and a Step Functions donation lifecycle with urgency scoring, Cognito sign-in, and JWT-protected routes.</li>
                      </ul>
                      <a href="https://annsetu.amplify.app" target="_blank" rel="noopener noreferrer" className="text-[#D4F87A] hover:text-white transition-colors">Live demo</a>
                    </div>
                  </div>
                </section>

                <hr className="border-white/10" />

                {/* Achievements */}
                <section>
                  <h2 className="text-xl text-[#FAFAFA] tracking-widest uppercase mb-4 font-semibold">Achievements</h2>
                  <ul className="list-disc pl-5 space-y-2 text-white/80">
                    <li>Maintained a CGPA of 8.5/10 in Computer Science Engineering at JUET.</li>
                    <li>Delivered two production applications during a six-month Data Scientist internship.</li>
                    <li>Coordinated major university events and technical initiatives.</li>
                    <li>Built projects across AI, full-stack development, and AWS serverless systems.</li>
                  </ul>
                </section>

                <hr className="border-white/10" />

                {/* Certifications */}
                <section>
                  <h2 className="text-xl text-[#FAFAFA] tracking-widest uppercase mb-4 font-semibold">Certifications</h2>
                  <ul className="list-disc pl-5 space-y-2 text-white/80">
                    <li>Python for Data Science | NPTEL</li>
                    <li>HTML5 and CSS3 | Infosys Springboard</li>
                    <li>C/C++ Programming | Infosys Springboard</li>
                    <li>Data Analytics Job Simulation | Deloitte, Forage</li>
                  </ul>
                </section>

                <hr className="border-white/10" />

                {/* Leadership */}
                <section className="pb-8">
                  <h2 className="text-xl text-[#FAFAFA] tracking-widest uppercase mb-6 font-semibold">Leadership & Positions of Responsibility</h2>
                  <div className="space-y-4">
                    <ul className="list-disc pl-5 space-y-2 text-white/80">
                      <li>Coordinator, VERTEX 2025 x JUET and Entrepreneurship Development Cell.</li>
                      <li>Volunteer, Tachyon Techfest and GeeksforGeeks.</li>
                    </ul>
                  </div>
                </section>

              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
