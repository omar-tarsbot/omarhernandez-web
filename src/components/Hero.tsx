import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function MagneticButton({ children, href, variant = 'primary' }: { children: React.ReactNode; href: string; variant?: 'primary' | 'glass' }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouse = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3);
  };

  const handleLeave = () => { x.set(0); y.set(0); };

  const cls = variant === 'primary'
    ? 'bg-white text-black hover:bg-white/90'
    : 'backdrop-blur-md bg-white/10 border border-white/20 text-white hover:bg-white/20';

  return (
    <motion.a
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      className={`inline-flex items-center gap-2 px-8 py-4 rounded-full text-lg font-medium tracking-tight cursor-pointer transition-all active:scale-[0.98] ${cls}`}
    >
      {children}
    </motion.a>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo('.hero-badge', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 0.2 });
        gsap.fromTo('.hero-h1', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.4 });
        gsap.fromTo('.hero-sub', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.7 });
        gsap.fromTo('.hero-btns', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', delay: 1.0 });
        gsap.fromTo('.hero-card', { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out', delay: 0.6 });
      }, containerRef);

      return () => ctx.revert();
    };

    loadGsap();
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-[100dvh] relative flex items-center overflow-hidden bg-black pt-20"
    >
      {/* Subtle mesh gradient */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-[-20%] left-[20%] w-[40%] h-[40%] rounded-full blur-[150px]" style={{ background: 'rgba(107,47,255,0.2)' }} />
        <div className="absolute bottom-[-10%] right-[10%] w-[35%] h-[35%] rounded-full blur-[120px]" style={{ background: 'rgba(107,47,255,0.1)' }} />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-12 lg:gap-16 items-center py-20 lg:py-0">
          {/* Text */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-pink-soft/30 text-pink-soft text-sm font-medium opacity-0">
              <span>Diseno web profesional en Valencia</span>
            </div>

            <h1 className="hero-h1 font-[family-name:var(--font-display)] text-5xl md:text-7xl lg:text-[5rem] font-bold text-white tracking-tighter leading-[1.05] opacity-0">
              Webs que venden para tu{' '}
              <span className="italic-accent">negocio.</span>
            </h1>

            <p className="hero-sub text-lg md:text-xl text-white/50 max-w-[50ch] leading-relaxed opacity-0">
              Diseno web profesional para negocios locales en Valencia. Sin excusas, sin letra pequena.
            </p>

            <div className="hero-btns flex flex-wrap gap-4 opacity-0">
              <MagneticButton href="https://wa.me/34612345678?text=Hola%20Omar%2C%20quiero%20una%20web" variant="primary">
                Pedir presupuesto &rarr;
              </MagneticButton>
              <MagneticButton href="#servicios" variant="glass">
                Ver servicios
              </MagneticButton>
            </div>
          </div>

          {/* Decorative purple gradient card */}
          <div className="hero-card hidden lg:block opacity-0">
            <div
              className="relative rounded-[1.25rem] overflow-hidden bg-gradient-to-br from-purple via-purple-soft to-black p-10 aspect-[4/5]"
              style={{ boxShadow: '0 0 80px 30px rgba(107,47,255,0.25)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="relative h-full flex flex-col justify-end">
                <p className="text-white/40 text-xs uppercase tracking-[0.2em] mb-3">Valencia, Espana</p>
                <p className="font-[family-name:var(--font-display)] text-3xl text-white tracking-tight leading-tight">
                  Webs Fortune 500<br />a precio de barrio
                </p>
              </div>
              {/* Arrow button */}
              <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7v10" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
