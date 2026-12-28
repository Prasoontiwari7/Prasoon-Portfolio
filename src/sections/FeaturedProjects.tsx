import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import LazyVideo from '../components/LazyVideo';

const projects = [
  {
    title: 'FinTrack',
    subtitle: 'AI-powered personal finance dashboard with WhatsApp integration, automated expense tracking, and smart financial insights',
    stack: 'React • Node.js • Python • Tailwind',
    focus: 'AI classification • Expense intelligence • Full-stack finance platform',
    image: '/images/hero-mountains.jpg',
    video: '/videos/fintrack.mp4',
    previewUrl: 'https://minor1-pearl.vercel.app/',
    previewLabel: 'Open live preview',
  },
  {
    title: 'Twiggy',
    subtitle: 'Explore the deployed Twiggy web experience.',
    stack: 'Web • Responsive UI',
    focus: 'Live deployed experience',
    image: '/images/hero-mountains.jpg',
    video: '/videos/twiggy.mp4',
    previewUrl: 'https://twiggy-nu.vercel.app/',
    previewLabel: 'Open live preview',
  },
  {
    title: 'AnnSetu',
    subtitle: 'Serverless food rescue platform connecting surplus food with people and organizations that need it.',
    stack: 'React • AWS • Serverless',
    focus: 'Food rescue • Serverless workflows • Community impact',
    image: '/images/hero-mountains.jpg',
    video: '/videos/annsetu.mp4',
    previewUrl: 'https://annsetu.amplify.app/',
    previewLabel: 'Open live preview',
  },
  {
    title: 'Video Renderer',
    subtitle: 'A high-performance video processing platform built with FFmpeg for rendering, transcoding, and media workflows',
    stack: 'FFmpeg • Python • React • FastAPI',
    focus: 'Video rendering • Media processing • Scalable backend pipelines',
    image: '/images/hero-mountains.jpg',
    video: '/videos/video-render-software.mp4',
    previewUrl: 'https://shyaratemplate-code.vercel.app/',
    previewLabel: 'Open live preview',
  },
  {
    title: 'GoSecure',
    subtitle: 'Smart Tourist Safety Monitoring System',
    stack: 'React • Node.js • AWS • GIS',
    focus: 'Real-time travel safety • Location monitoring • SOS alerts',
    image: '/images/hero-mountains.jpg',
    video: '/videos/gosecure-preview.mp4',
    previewUrl: 'https://github.com/Prasoontiwari7/GoSecure',
    previewLabel: 'View repository',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.2, once: true });

  const openPreview = () => {
    window.open(project.previewUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      ref={ref}
      className="project-card relative w-full rounded-2xl overflow-hidden group cursor-pointer"
      style={{
        minHeight: 'clamp(440px, 60vh, 600px)',
        border: '1px solid rgba(255,255,255,0.1)',
      }}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
      onClick={openPreview}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openPreview();
        }
      }}
      role="link"
      tabIndex={0}
      aria-label={`${project.previewLabel}: ${project.title}`}
      onMouseEnter={(e) => {
        const video = e.currentTarget.querySelector('video');
        if (video) (video as HTMLVideoElement).play().catch(() => {});
      }}
      onMouseLeave={(e) => {
        const video = e.currentTarget.querySelector('video');
        if (video) (video as HTMLVideoElement).pause();
      }}
    >
      {/* Background Media */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {project.video ? (
          <LazyVideo
            src={project.video}
            poster={project.image}
            className="w-full h-full"
            style={{ position: 'absolute', inset: 0 }}
            autoPlayWhenVisible
            playOnMobile
            rootMargin="100px 0px"
          />
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent opacity-70 group-hover:opacity-40 transition-opacity duration-500 z-[1]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-[clamp(440px,60vh,600px)] flex-col justify-end p-6 md:p-12">
        <div className="max-w-3xl">
          <h4 className="text-[#D4F87A] text-xs tracking-[0.2em] uppercase mb-4" style={{ fontFamily: 'var(--font-body)' }}>
            {project.stack}
          </h4>
          <h3 className="text-[#FAFAFA] text-3xl md:text-6xl mb-2" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.02em' }}>
            {project.title}
          </h3>
          <p className="text-white/80 text-base md:text-xl mb-4" style={{ fontFamily: 'var(--font-body)' }}>
            {project.subtitle}
          </p>
          <p className="text-[#888888] text-sm tracking-wider uppercase mb-8" style={{ fontFamily: 'var(--font-body)' }}>
            Focus: {project.focus}
          </p>

          <span className="inline-flex min-h-11 items-center rounded-full border border-[#D4F87A]/40 bg-[#D4F87A]/10 px-5 py-3 text-xs font-medium uppercase tracking-widest text-[#D4F87A]">
            {project.previewLabel}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headingRef, { amount: 0.8, once: true });

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-[#0A0A0A]"
      style={{ padding: '120px clamp(20px, 4vw, 60px)' }}
    >
      {/* Section Heading */}
      <div
        ref={headingRef}
        className="flex items-center gap-6 mb-16"
      >
        <motion.div
          className="hairline-left flex-1 h-px"
          style={{ backgroundColor: 'rgba(255,255,255,0.1)', originX: 1 }}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />
        <h2
          className="text-[#FAFAFA] whitespace-nowrap"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(32px, 6vw, 96px)',
            letterSpacing: '0.04em',
            lineHeight: 1,
          }}
        >
          FEATURED PROJECTS
        </h2>
        <motion.div
          className="hairline-right flex-1 h-px"
          style={{ backgroundColor: 'rgba(255,255,255,0.1)', originX: 0 }}
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <div className="flex flex-col gap-10 max-w-[1400px] mx-auto">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
