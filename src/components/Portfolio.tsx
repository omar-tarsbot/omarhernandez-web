import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface Project {
  name: string;
  type: string;
  tier: string;
  seed: string;
}

const projects: Project[] = [
  { name: 'Restaurante La Madruga', type: 'Restauracion', tier: 'Estandar', seed: 'madruga' },
  { name: 'Clinica Dental Costera', type: 'Salud', tier: 'Premium', seed: 'dentalcostera' },
  { name: 'Peluqueria Renata', type: 'Belleza', tier: 'Basico', seed: 'renata' },
  { name: 'Taller Mecanico Hnos. Vidal', type: 'Automocion', tier: 'Estandar', seed: 'tallervidal' },
];

function TiltCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [8, -8]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-8, 8]), { stiffness: 200, damping: 25 });

  const handleMouse = (e: React.MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => { mouseX.set(0.5); mouseY.set(0.5); };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="portfolio-card group relative rounded-[1.25rem] overflow-hidden cursor-pointer border border-white/10"
    >
      <div className="aspect-[4/3] relative">
        <img
          src={`https://picsum.photos/seed/${project.seed}/800/600`}
          alt={`Web de ${project.name}`}
          width={800}
          height={600}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex items-end justify-between">
        <div>
          <p className="text-white/40 text-xs uppercase tracking-[0.15em] mb-2">
            {project.type} &middot; Plan {project.tier}
          </p>
          <h3 className="font-[family-name:var(--font-display)] text-xl md:text-2xl text-white tracking-tight">
            {project.name}
          </h3>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
            <path d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo('.portfolio-label', { y: 20, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: '.portfolio-label', start: 'top 85%' },
        });
        gsap.fromTo('.portfolio-title', { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.portfolio-title', start: 'top 85%' },
        });
        gsap.fromTo('.portfolio-card', { y: 60, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: { trigger: '.portfolio-grid', start: 'top 80%' },
        });
      }, sectionRef);

      return () => ctx.revert();
    };

    loadGsap();
  }, []);

  return (
    <section ref={sectionRef} id="portfolio" className="py-32 md:py-44 bg-black">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="mb-16 md:mb-24">
          <div className="portfolio-label inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-pink-soft/30 text-pink-soft text-sm font-medium mb-6 opacity-0">
            Trabajos recientes
          </div>
          <h2 className="portfolio-title font-[family-name:var(--font-display)] text-4xl md:text-6xl tracking-tighter leading-none text-white opacity-0">
            Lo que <span className="italic-accent">construyo.</span>
          </h2>
        </div>

        <div className="portfolio-grid grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-6">
          <div className="space-y-6">
            <TiltCard project={projects[0]} />
            <TiltCard project={projects[2]} />
          </div>
          <div className="space-y-6 md:mt-16">
            <TiltCard project={projects[1]} />
            <TiltCard project={projects[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}
