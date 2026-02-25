import { useEffect, useRef } from 'react';

export default function ValueProposition() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        // Big statement reveal
        gsap.fromTo(
          '.value-statement',
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.value-statement',
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );

        // Counter animations
        const counters = sectionRef.current?.querySelectorAll('.counter-value');
        counters?.forEach((counter, i) => {
          const target = parseInt(counter.getAttribute('data-target') || '0', 10);
          const obj = { val: 0 };

          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            delay: i * 0.2,
            scrollTrigger: {
              trigger: counter,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
            onUpdate: () => {
              counter.textContent = Math.floor(obj.val).toString();
            },
          });
        });

        // Stagger stat cards
        gsap.fromTo(
          '.stat-card',
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: '.stats-grid',
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }, sectionRef);

      return () => ctx.revert();
    };

    loadGsap();
  }, []);

  const stats = [
    { value: 50, suffix: '+', label: 'webs entregadas' },
    { value: 5, suffix: '', label: 'dias promedio' },
    { value: 100, suffix: '%', label: 'satisfaccion' },
  ];

  return (
    <section ref={sectionRef} className="py-32 md:py-44 bg-surface">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Asymmetric layout: statement takes most space */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-16 lg:gap-24 items-start">
          <div>
            <p className="value-statement font-[family-name:var(--font-display)] text-3xl md:text-5xl lg:text-6xl tracking-tighter leading-[1.1] text-offblack opacity-0">
              Tu competencia tiene una web de &#8364;3.000.{' '}
              <span className="text-accent">La tuya costar&aacute; &#8364;100 y se ver&aacute; mejor.</span>
            </p>
          </div>

          <div className="stats-grid flex flex-col gap-8 lg:pt-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="stat-card border-t border-border pt-6 opacity-0"
              >
                <div className="font-[family-name:var(--font-display)] text-5xl md:text-6xl font-bold tracking-tighter text-offblack">
                  <span className="counter-value" data-target={stat.value}>
                    0
                  </span>
                  {stat.suffix}
                </div>
                <p className="text-muted text-base mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
