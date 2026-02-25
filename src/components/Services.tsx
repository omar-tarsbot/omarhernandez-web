import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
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

function SpotlightCard({
  tier,
  index,
}: {
  tier: ServiceTier;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightX = useSpring(mouseX, { stiffness: 200, damping: 30 });
  const spotlightY = useSpring(mouseY, { stiffness: 200, damping: 30 });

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
      className={`service-card relative group rounded-[2rem] p-8 md:p-10 transition-colors ${
        tier.featured
          ? 'bg-offblack text-white md:scale-105 md:-my-4'
          : 'bg-white text-offblack border border-border'
      }`}
      style={{ opacity: 0 }}
    >
      {/* Spotlight border effect */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(300px circle at ${spotlightX.get()}px ${spotlightY.get()}px, ${
            tier.featured ? 'rgba(0,102,255,0.15)' : 'rgba(0,102,255,0.08)'
          }, transparent 80%)`,
        }}
      />

      <div className="relative z-10">
        <p
          className={`text-sm uppercase tracking-[0.15em] font-medium ${
            tier.featured ? 'text-accent' : 'text-muted'
          }`}
        >
          {tier.name}
        </p>

        <div className="mt-6 mb-4">
          <span className="font-[family-name:var(--font-display)] text-6xl md:text-7xl font-bold tracking-tighter">
            &#8364;{tier.price}
          </span>
        </div>

        <p
          className={`text-base leading-relaxed max-w-[40ch] ${
            tier.featured ? 'text-white/70' : 'text-muted'
          }`}
        >
          {tier.description}
        </p>

        <div className={`my-8 space-y-0 divide-y ${
          tier.featured ? 'divide-white/10' : 'divide-border'
        }`}>
          {tier.features.map((feature) => (
            <p
              key={feature}
              className={`py-3 text-sm ${
                tier.featured ? 'text-white/80' : 'text-offblack/80'
              }`}
            >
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
              ? 'bg-accent text-white hover:bg-accent-hover'
              : 'bg-offblack text-white hover:bg-offblack/90'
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
        gsap.fromTo(
          '.services-title',
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.services-title',
              start: 'top 85%',
            },
          }
        );

        gsap.fromTo(
          '.service-card',
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.2,
            scrollTrigger: {
              trigger: '.services-grid',
              start: 'top 80%',
            },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    };

    loadGsap();
  }, []);

  return (
    <section ref={sectionRef} id="servicios" className="py-32 md:py-44 bg-surface">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="mb-16 md:mb-24">
          <h2 className="services-title font-[family-name:var(--font-display)] text-4xl md:text-6xl tracking-tighter leading-none text-offblack opacity-0">
            Elige tu plan
          </h2>
        </div>

        {/* Bento-style: featured center, flanking smaller */}
        <div className="services-grid grid grid-cols-1 md:grid-cols-[1fr_1.15fr_1fr] gap-6 md:gap-4 items-start">
          {tiers.map((tier, i) => (
            <SpotlightCard key={tier.name} tier={tier} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
