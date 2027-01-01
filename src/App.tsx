import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CreatorNetwork } from './components/CreatorNetwork';
import { ContactSection } from './components/ContactSection';
import {
  ABOUT_PILLARS,
  SERVICES,
  STRATEGY_STEPS,
  WHY_CHOOSE_US,
} from './data/orbitsData';

export default function App() {
  const [shortlist, setShortlist] = useState<string[]>([]);

  const handleToggleShortlist = (creatorId: string) => {
    setShortlist((prev) =>
      prev.includes(creatorId)
        ? prev.filter((id) => id !== creatorId)
        : [...prev, creatorId]
    );
  };

  const handleRemoveFromShortlist = (creatorId: string) => {
    setShortlist((prev) => prev.filter((id) => id !== creatorId));
  };

  const handleClearShortlist = () => {
    setShortlist([]);
  };

  return (
    <div className="min-h-screen bg-[#F6F7FD] text-[#141747]">
      <Header />

      <main>
        <Hero />

        {/* About / Mission / Vision */}
        <section id="about" className="bg-[#F6F7FD] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#141747] sm:text-4xl lg:text-[2.85rem] text-balance">
                Building the next chapter of digital influence.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#2D315C] sm:text-xl">
                Orbitsmedia is an influencer marketing agency built on the belief that the right
                voices can create powerful connections between brands and audiences.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2">
              {ABOUT_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border-t-[3px] border-[#2F38CE] pt-5"
                >
                  <h3 className="font-display text-lg font-bold text-[#141747]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-base leading-relaxed text-[#3C406B]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-[#EAEEFC] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#141747] sm:text-4xl lg:text-[2.65rem]">
              Our services
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {SERVICES.map((service) => (
                <article
                  key={service.index}
                  className="flex flex-col rounded-2xl bg-white p-7 ring-1 ring-[#141747]/6 sm:p-8"
                >
                  <span className="font-display text-xs font-bold text-[#2F38CE] tabular-nums">
                    {service.index}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#141747] sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#4D5178]">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Influencer Network */}
        <CreatorNetwork
          shortlist={shortlist}
          onToggleShortlist={handleToggleShortlist}
          onClearShortlist={handleClearShortlist}
        />

        {/* Campaign Strategy */}
        <section id="strategy" className="bg-[#141747] py-20 text-white sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
              Campaign strategy
            </h2>

            <ol className="mt-10 divide-y divide-white/15">
              {STRATEGY_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="grid grid-cols-[2.5rem_1fr] items-baseline gap-4 py-7 sm:grid-cols-[3.5rem_1fr] sm:gap-6"
                >
                  <span className="font-display text-3xl font-bold text-[#E9BE4A] tabular-nums sm:text-4xl">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-base leading-relaxed text-[#CFD4F0]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Collaborations */}
        <section id="collaborations" className="bg-[#EFE2C8] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#141747] sm:text-4xl lg:text-[2.65rem]">
                Our collaborations
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-[#2D315C] sm:text-xl">
                Our first campaign stories will appear here, with results and feedback from the
                brands we work with.
              </p>
              <a
                href="#contact"
                className="mt-8 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#141747] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#2F38CE] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F38CE]"
              >
                Start a campaign with us
              </a>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="why" className="bg-[#F6F7FD] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#141747] sm:text-4xl lg:text-[2.65rem]">
              Why choose us?
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.title}
                  className="border-t-[3px] border-[#2F38CE] pt-5"
                >
                  <h3 className="font-display text-lg font-bold text-[#141747]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#3C406B]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact & Founders */}
        <ContactSection
          shortlist={shortlist}
          onRemoveFromShortlist={handleRemoveFromShortlist}
        />
      </main>

      <footer className="border-t border-white/10 bg-[#10123B] py-8 text-[#CFD4F0]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-sm sm:flex-row sm:items-center">
          <a href="#top" className="font-display text-base font-bold text-white whitespace-nowrap">
            Orbitsmedia
          </a>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#about" className="hover:text-white transition-colors whitespace-nowrap">
              About
            </a>
            <a href="#services" className="hover:text-white transition-colors whitespace-nowrap">
              Services
            </a>
            <a href="#creators" className="hover:text-white transition-colors whitespace-nowrap">
              Creators
            </a>
            <a href="#strategy" className="hover:text-white transition-colors whitespace-nowrap">
              Strategy
            </a>
            <a href="#contact" className="hover:text-white transition-colors whitespace-nowrap">
              Contact
            </a>
          </div>
          <p className="text-xs text-[#9EA4CA] whitespace-nowrap">
            © {new Date().getFullYear()} Orbitsmedia
          </p>
        </div>
      </footer>
    </div>
  );
}
