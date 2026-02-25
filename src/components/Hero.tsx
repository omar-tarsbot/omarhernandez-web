import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { WhatsappLogo, CaretDown } from '@phosphor-icons/react';

function MagneticButton({ children, href }: { children: React.ReactNode; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouse = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.3);
    y.set((e.clientY - centerY) * 0.3);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.97 }}
      className="inline-flex items-center gap-3 bg-accent text-white px-8 py-4 rounded-full text-lg font-medium tracking-tight cursor-pointer transition-colors hover:bg-accent-hover"
    >
      {children}
    </motion.a>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    const loadGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.hero-name',
          { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.2, ease: 'power4.out', delay: 0.3 }
        );
        gsap.fromTo(
          '.hero-tagline',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.8 }
        );
        gsap.fromTo(
          '.hero-subtitle',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 1.0 }
        );
        gsap.fromTo(
          '.hero-cta',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', delay: 1.3 }
        );
        gsap.fromTo(
          '.hero-visual',
          { scale: 1.05, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.4, ease: 'power2.out', delay: 0.5 }
        );
        gsap.fromTo(
          '.hero-scroll',
          { opacity: 0 },
          { opacity: 1, duration: 0.5, delay: 2.0 }
        );
      }, containerRef);

      return () => ctx.revert();
    };

    loadGsap();
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-[100dvh] relative flex items-center overflow-hidden bg-offblack"
    >
      {/* Mesh gradient background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/10 blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-8 items-center py-20 lg:py-0">
          {/* Text Side */}
          <div className="space-y-8">
            <h1 className="hero-name font-[family-name:var(--font-display)] text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter leading-none opacity-0">
              Omar<br />Hernandez
            </h1>
            <p className="hero-tagline text-2xl md:text-3xl lg:text-4xl text-white/90 font-[family-name:var(--font-display)] tracking-tight leading-tight opacity-0">
              Webs que venden.<br />
              <span className="text-accent">Desde &#8364;100.</span>
            </p>
            <p className="hero-subtitle text-lg md:text-xl text-white/60 max-w-[50ch] leading-relaxed opacity-0">
              Dise&ntilde;o web profesional para negocios locales en Valencia. Sin excusas, sin letra peque&ntilde;a.
            </p>
            <div className="hero-cta flex flex-wrap gap-4 opacity-0">
              <MagneticButton href="https://wa.me/34612345678?text=Hola%20Omar%2C%20quiero%20una%20web">
                <WhatsappLogo size={22} weight="fill" />
                Ver servicios
              </MagneticButton>
            </div>
          </div>

          {/* Visual Side */}
          <div className="hero-visual relative opacity-0 hidden lg:block">
            <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden">
              <img
                src="https://picsum.photos/seed/omarhero/600/800"
                alt="Diseno web profesional"
                width={600}
                height={800}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-offblack/60 via-transparent to-transparent" />
            </div>
            {/* Floating accent element */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 bg-accent text-white px-6 py-3 rounded-2xl text-sm font-medium shadow-[0_20px_40px_-15px_rgba(0,102,255,0.4)]"
            >
              +50 webs entregadas
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-white/40 text-xs uppercase tracking-[0.2em] font-medium">Scroll</span>
        <CaretDown size={20} className="text-white/40" />
      </motion.div>
    </section>
  );
}
