import { useEffect, useRef } from 'react';

export default function ValueProposition() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadGsap = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo('.value-statement', { y: 60, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: '.value-statement', start: 'top 85%' },
        });

        gsap.fromTo('.value-muted', { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.value-muted', start: 'top 85%' },
        });

        const counters = sectionRef.current?.querySelectorAll('.counter-value');
        counters?.forEach((counter, i) => {
          const target = parseFloat(counter.getAttribute('data-target') || '0');
          const isDecimal = counter.getAttribute('data-decimal') === 'true';
          const obj = { val: 0 };

          gsap.to(obj, {
            val: target, duration: 2, ease: 'power2.out', delay: i * 0.2,
            scrollTrigger: { trigger: counter, start: 'top 85%' },
            onUpdate: () => {
              counter.textContent = isDecimal ? obj.val.toFixed(1) : Math.floor(obj.val).toString();
            },
          });
        });

        gsap.fromTo('.stat-card', { y: 40, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: { trigger: '.stats-grid', start: 'top 80%' },
        });
      }, sectionRef);

      return () => ctx.revert();
    };

    loadGsap();
  }, []);

  const stats = [
    { value: 47, suffix: '', label: 'webs entregadas', decimal: false },
    { value: 4.3, suffix: '', label: 'dias promedio', decimal: true },
    { value: 96, suffix: '%', label: 'satisfaccion', decimal: false },
  ];

  return (
    <section ref={sectionRef} className="py-32 md:py-44 bg-black">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-5xl">
          <p className="value-statement font-[family-name:var(--font-display)] text-3xl md:text-5xl lg:text-6xl tracking-tighter leading-[1.1] text-white opacity-0">
            Tu competencia tiene una web de &euro;3.000.{' '}
            La tuya costara{' '}
            <span className="italic-accent">&euro;100</span>
            {' '}y se vera mejor.
          </p>
          <p className="value-muted text-white/40 text-lg md:text-xl leading-relaxed mt-8 max-w-[55ch] opacity-0">
            No necesitas una agencia de marketing ni un presupuesto enorme. Solo alguien que sepa lo que hace y cobre lo justo.
          </p>
        </div>

        <div className="stats-grid grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card border-t border-white/10 pt-8 opacity-0">
              <div className="font-[family-name:var(--font-display)] text-5xl md:text-6xl font-bold tracking-tighter text-white">
                <span className="counter-value" data-target={stat.value} data-decimal={stat.decimal.toString()}>
                  0
                </span>
                {stat.suffix}
              </div>
              <p className="text-white/40 text-base mt-2">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
