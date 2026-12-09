"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export interface Slide {
  image: string;
  srcSet?: string;
  mobile?: string;
  kicker: string;
  title: string;
  text: string;
  cta: { label: string; href: string };
  secondary?: { label: string; href: string };
  accent?: string;
  tab?: string;
}

const INTERVAL = 6500;

export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [warm, setWarm] = useState(false);
  const reduced = useRef(false);
  const n = slides.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Load the other slides' photos only once the first slide is on screen.
    const t = setTimeout(() => setWarm(true), 2500);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (paused || reduced.current || n < 2) return;
    const t = setTimeout(() => go(i + 1), INTERVAL);
    return () => clearTimeout(t);
  }, [i, paused, go, n]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="ECS Group highlights"
      className="relative isolate overflow-hidden bg-navy-950"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
    >
      <div className="grid">
        {slides.map((s, k) => {
          const active = k === i;
          return (
            <div
              key={s.image}
              role="group"
              aria-roledescription="slide"
              aria-label={`${k + 1} of ${n}`}
              aria-hidden={!active}
              className={`relative col-start-1 row-start-1 transition-opacity duration-700 ${active ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"}`}
            >
              {(k === 0 || warm || active) && (
                <picture>
                  {s.mobile && <source media="(max-width: 640px)" srcSet={s.mobile} />}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/assets/img/${s.image}.webp`}
                    srcSet={s.srcSet}
                    sizes="100vw"
                    alt=""
                    width={1920}
                    height={1080}
                    loading={k === 0 ? "eager" : "lazy"}
                    fetchPriority={k === 0 ? "high" : undefined}
                    decoding={k === 0 ? undefined : "async"}
                    className={`absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${active ? "scale-105" : "scale-100"}`}
                  />
                </picture>
              )}
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/35" />
              <div className="container-x flex min-h-[540px] flex-col justify-center pt-14 pb-40 sm:pb-48 sm:min-h-[680px] lg:min-h-[740px]">
                <div className="max-w-2xl">
                  <p className="flex items-center gap-2 text-sm font-medium text-white/75">
                    {s.accent && <span className="h-2 w-2 rounded-full" style={{ background: s.accent }} />}
                    {s.kicker}
                  </p>
                  {k === 0 ? (
                    <h1 className="mt-5 text-[40px] leading-[1.05] font-semibold text-white sm:text-[56px] lg:text-[64px]">{s.title}</h1>
                  ) : (
                    <h2 className="mt-5 text-[40px] leading-[1.05] font-semibold text-white sm:text-[56px] lg:text-[64px]">{s.title}</h2>
                  )}
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">{s.text}</p>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <Link href={s.cta.href} tabIndex={active ? 0 : -1} className="btn bg-brand-red text-white hover:bg-[#c3141c]">
                      {s.cta.label}
                      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                    {s.secondary && (
                      <Link href={s.secondary.href} tabIndex={active ? 0 : -1} className="btn border border-white/30 text-white hover:bg-white/10">
                        {s.secondary.label}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {n > 1 && (
        <div className="absolute inset-x-0 bottom-0 z-20">
          <div className="container-x flex items-center justify-between gap-6 pb-20 sm:pb-24">
            <div className="flex flex-1 gap-2" role="tablist" aria-label="Choose slide">
              {slides.map((s, k) => (
                <button
                  key={s.image}
                  type="button"
                  role="tab"
                  aria-selected={k === i}
                  aria-label={`Slide ${k + 1}: ${s.kicker}`}
                  onClick={() => go(k)}
                  className="group relative h-11 max-w-24 flex-1 sm:h-14 sm:max-w-44"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/25 sm:top-2 sm:translate-y-0">
                    <span
                      key={`${i}-${paused}`}
                      className={`block h-full bg-white ${k < i ? "w-full" : k === i ? (paused ? "w-full" : "animate-[grow_6500ms_linear_forwards]") : "w-0"}`}
                    />
                  </span>
                  {s.tab && (
                    <span className={`absolute inset-x-0 bottom-0 hidden truncate text-left text-[13px] font-medium transition-colors sm:block ${k === i ? "text-white" : "text-white/55 group-hover:text-white/80"}`}>
                      {s.tab}
                    </span>
                  )}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => go(i - 1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white hover:bg-white/10"
              >
                <svg className="h-4 w-4 rotate-180" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => go(i + 1)}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white hover:bg-white/10"
              >
                <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
