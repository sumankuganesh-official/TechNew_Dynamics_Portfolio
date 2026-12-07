import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Users } from 'lucide-react';
import { COMPANY_CONFIG } from '@/data/company';
import { HeroEcosystemScene } from '@/components/3d/HeroEcosystemScene';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.25,
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    const headerOffset = window.innerWidth >= 640 ? 80 : 64;
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden pt-20 pb-16"
    >
      {/* Subtle radial ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[540px] w-[780px] rounded-full bg-violet-600/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-[380px] w-[520px] rounded-full bg-cyan-500/10 blur-[130px]"
      />

      {/* Interactive 3D Ecosystem */}
      <HeroEcosystemScene />

      {/* Foreground Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-violet-500/30 bg-slate-950/70 px-4 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="font-mono-tech text-[11px] sm:text-xs tracking-[0.24em] text-slate-200 uppercase">
            {COMPANY_CONFIG.tagline}
          </span>
        </div>

        <p className="hero-stagger mt-6 font-display text-sm sm:text-base font-semibold tracking-[0.32em] uppercase text-cyan-300/90">
          {COMPANY_CONFIG.name}
        </p>

        <h1 className="hero-stagger mt-4 font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.06]">
          <span className="bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            {COMPANY_CONFIG.hero.headline}
          </span>
        </h1>

        <p className="hero-stagger mx-auto mt-6 max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
          {COMPANY_CONFIG.hero.supportingText}
        </p>

        <div className="hero-stagger mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_35px_-10px_rgba(139,92,246,0.65)] transition-all hover:brightness-110 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
          >
            <span>{COMPANY_CONFIG.hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('teams')}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-7 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
          >
            <Users className="h-4 w-4 text-cyan-400" />
            <span>{COMPANY_CONFIG.hero.secondaryCta}</span>
          </button>
        </div>
      </div>

      {/* Smooth scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg p-1"
      >
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.25em]">
          Scroll
        </span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </button>
    </section>
  );
}
