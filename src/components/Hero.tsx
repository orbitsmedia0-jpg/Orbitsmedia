import { ArrowDownRight } from 'lucide-react';
import { useState } from 'react';

export function Hero() {
  const [logoError, setLogoError] = useState(false);

  return (
    <section
      id="top"
      className="hero-atmosphere relative overflow-hidden border-b border-[#141747]/8"
    >
      {/* Subtle orbital arc lines echoing the Orbitsmedia PDF cover */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <ellipse
          cx="820"
          cy="340"
          rx="960"
          ry="290"
          transform="rotate(-14 820 340)"
          stroke="#2F38CE"
          strokeOpacity="0.14"
          strokeWidth="1.25"
        />
        <ellipse
          cx="700"
          cy="430"
          rx="860"
          ry="250"
          transform="rotate(-10 700 430)"
          stroke="#2F38CE"
          strokeOpacity="0.09"
          strokeWidth="1"
        />
      </svg>

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-20 text-center sm:py-28 lg:py-32">
        <div className="mb-8 flex items-center justify-center">
          {!logoError ? (
            <img
              src="/assets/orbits/logo.png"
              alt="Orbitsmedia emblem"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-44 w-auto object-contain sm:h-56 lg:h-64 drop-shadow-[0_18px_36px_rgba(20,23,71,0.12)]"
            />
          ) : (
            <div className="flex h-44 w-44 items-center justify-center rounded-full border-[14px] border-[#2F38CE] text-[#141747] font-display text-3xl font-bold">
              O
            </div>
          )}
        </div>

        <h1 className="font-display text-[clamp(2.75rem,7vw,5.25rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#141747] text-balance">
          Orbitsmedia
        </h1>

        <p className="mt-5 font-display text-lg font-semibold text-[#141747] sm:text-xl">
          Influencer Marketing Agency
        </p>

        <p className="mt-2 text-lg text-[#2D315C] sm:text-xl">
          Where brands meet influence.
        </p>

        <p className="mt-6 text-sm font-medium text-[#4D5178] sm:text-base">
          Strategy, creativity and real growth
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#141747] px-7 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#2F38CE] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F38CE]"
          >
            Start a campaign with us
          </a>
          <a
            href="#creators"
            className="inline-flex min-h-[46px] items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#2F38CE] whitespace-nowrap shrink-0 underline-offset-4 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F38CE]"
          >
            Explore creator network
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
