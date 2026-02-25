import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useMotionTemplate, useSpring } from 'framer-motion';
import { WhatsappLogo } from '@phosphor-icons/react';

interface ServiceTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
}

const tiers: ServiceTier[] = [
  {
    name: 'Basico',
    price: '100',
    description: 'Landing page profesional, perfecta para empezar.',
    features: [
      'Una pagina completa',
      'Diseno responsive',
      'Formulario de contacto',
      'SEO basico',
      'Entrega en 3 dias',
    ],
  },
  {
    name: 'Estandar',
    price: '200',
    description: 'Web multipagina con todo lo que tu negocio necesita.',
    features: [
      'Hasta 5 paginas',
      'Diseno a medida',
      'Animaciones premium',
      'SEO avanzado',
      'Google Maps integrado',
      'Entrega en 5 dias',
    ],
    featured: true,
  },
  {
    name: 'Premium',
    price: '300',
    description: 'La experiencia completa. Tu negocio al siguiente nivel.',
    features: [
      'Paginas ilimitadas',
      'Diseno exclusivo',
      'Animaciones cinematicas',
      'SEO + Analytics',
      'Blog o catalogo',
      'Soporte 30 dias',
      'Entrega en 7 dias',
    ],
  },
];

function SpotlightCard({ tier }: { tier: ServiceTier }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 200, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 30 });

  const background = useMotionTemplate`radial-gradient(300px circle at ${springX}px ${springY}px, ${
    tier.featured ? 'rgba(107,47,255,0.2)' : 'rgba(107,47,255,0.1)'
  }, transparent 80%)`;

  const handleMouse = (e: React.MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouse}
      className={`service-card relative group rounded-[1.25rem] p-8 md:p-10 transition-colors overflow-hidden ${
        tier.featured
          ? 'md:scale-105 md:-my-4'
          : 'border border-white/10'
      }`}
      style={{
        opacity: 0,
        background: tier.featured
          ? 'linear-gradient(135deg, #6B2FFF 0%, #1a0a3e 60%, #000000 100%)'
          : 'rgba(255,255,255,0.03)',
        boxShadow: tier.featured ? '0 0 60px 20px rgba(107,47,255,0.2)' : undefined,
      }}
    >
      {/* Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[1.25rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background }}
      />

      <div className="relative z-10">
        <p className={`text-sm uppercase tracking-[0.15em] font-medium ${
          tier.featured ? 'text-pink-soft' : 'text-white/40'
        }`}>
          {tier.name}
        </p>

        <div className="mt-6 mb-4">
          <span className="font-[family-name:var(--font-display)] text-6xl md:text-7xl font-bold tracking-tighter text-white">
            &euro;{tier.price}
          </span>
        </div>

        <p className="text-white/50 text-base leading-relaxed max-w-[40ch]">
          {tier.description}
        </p>

        <div className="my-8 space-y-0 divide-y divide-white/10">
          {tier.features.map((feature) => (
            <p key={feature} className="py-3 text-sm text-white/70">
              {feature}
            </p>
          ))}
        </div>

        <a
          href={`https://wa.me/34612345678?text=Hola%20Omar%2C%20quiero%20el%20plan%20${tier.name}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all active:scale-[0.98] ${
            tier.featured
              ? 'bg-white text-black hover:bg-white/90'
              : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
          }`}
        >
          <WhatsappLogo size={18} weight="fill" />
          Quiero esto
        </a>
      </div>
    </motion.div>
  );
}

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo('.services-label', { y: 20, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.6, ease: 'power3.out',
          scrollTrigger: { trigger: '.services-label', start: 'top 85%' },
        });
        gsap.fromTo('.services-title', { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.services-title', start: 'top 85%' },
        });
        gsap.fromTo('.service-card', { y: 60, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.2,
          scrollTrigger: { trigger: '.services-grid', start: 'top 80%' },
        });
      }, sectionRef);

      return () => ctx.revert();
    };

    loadGsap();
  }, []);

  return (
    <section ref={sectionRef} id="servicios" className="py-32 md:py-44 bg-black">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="mb-16 md:mb-24">
          <div className="services-label inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-pink-soft/30 text-pink-soft text-sm font-medium mb-6 opacity-0">
            Planes simples
          </div>
          <h2 className="services-title font-[family-name:var(--font-display)] text-4xl md:text-6xl tracking-tighter leading-none text-white opacity-0">
            Webs que <span className="italic-accent">venden.</span>
          </h2>
          <p className="text-white/40 text-lg mt-4 max-w-[50ch]">
            Elige el plan que mejor se adapte a tu negocio. Sin sorpresas, sin costes ocultos.
          </p>
        </div>

        <div className="services-grid grid grid-cols-1 md:grid-cols-[1fr_1.15fr_1fr] gap-6 md:gap-4 items-start">
          {tiers.map((tier) => (
            <SpotlightCard key={tier.name} tier={tier} />
          ))}
        </div>
      </div>
    </section>
  );
}
