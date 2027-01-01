import { useMemo, useState } from 'react';
import { Check, ExternalLink, Plus, Search, X } from 'lucide-react';
import { CREATORS, type CreatorProfile } from '../data/orbitsData';

type SortOption = 'default' | 'followers' | 'views';

interface CreatorNetworkProps {
  shortlist: string[];
  onToggleShortlist: (creatorId: string) => void;
  onClearShortlist: () => void;
}

function CreatorAvatar({ creator }: { creator: CreatorProfile }) {
  const [failed, setFailed] = useState(false);
  const initials = creator.name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full p-1 ring-[3px] ring-[#E9BE4A] bg-white">
      {!failed ? (
        <img
          src={creator.avatar}
          alt={creator.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full rounded-full object-cover bg-[#EAEEFC]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center rounded-full bg-[#EAEEFC] font-display text-xl font-bold text-[#141747]">
          {initials}
        </div>
      )}
    </div>
  );
}

export function CreatorNetwork({
  shortlist,
  onToggleShortlist,
  onClearShortlist,
}: CreatorNetworkProps) {
  const [activeNiche, setActiveNiche] = useState<'Education'>('Education');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const filteredCreators = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const list = CREATORS.filter((creator) => {
      if (creator.niche !== activeNiche) return false;
      if (!normalized) return true;
      return (
        creator.name.toLowerCase().includes(normalized) ||
        creator.handle.toLowerCase().includes(normalized) ||
        creator.audienceLocation.toLowerCase().includes(normalized) ||
        creator.audienceAge.toLowerCase().includes(normalized)
      );
    });

    if (sortBy === 'followers') {
      return [...list].sort((a, b) => b.followersSort - a.followersSort);
    }
    if (sortBy === 'views') {
      return [...list].sort((a, b) => b.avgReelViewsSort - a.avgReelViewsSort);
    }
    return list;
  }, [activeNiche, query, sortBy]);

  return (
    <section id="creators" className="bg-[#F6F7FD] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#141747] sm:text-4xl lg:text-[2.65rem] text-balance">
              Our influencer network
            </h2>
            <p className="mt-3 text-base text-[#4D5178]">
              Choose one or more niches. Figures are as reported by each creator.
            </p>
          </div>

          <div className="text-sm font-medium text-[#4D5178] tabular-nums whitespace-nowrap shrink-0">
            Showing {filteredCreators.length} of {CREATORS.length} creators
          </div>
        </div>

        {/* Interactive filter, search, and sort controls */}
        <div className="mt-8 flex flex-col gap-4 border-b border-[#141747]/10 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveNiche('Education')}
              aria-pressed={activeNiche === 'Education'}
              className={`min-h-[42px] rounded-full px-5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F38CE] ${
                activeNiche === 'Education'
                  ? 'bg-[#2F38CE] text-white'
                  : 'bg-[#EAEEFC] text-[#141747] hover:bg-[#DCE2FA]'
              }`}
            >
              Education
            </button>
            <span className="ml-2 text-sm text-[#4D5178] tabular-nums">
              {CREATORS.length} creators
            </span>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4D5178]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, handle, city"
                aria-label="Search creators"
                className="min-h-[42px] w-full rounded-lg border border-[#141747]/15 bg-white pl-9 pr-8 text-sm text-[#141747] placeholder:text-[#6B6F94] focus:border-[#2F38CE] focus:outline-none focus:ring-2 focus:ring-[#2F38CE]/15 sm:w-64"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4D5178] hover:text-[#141747]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort creators"
              className="min-h-[42px] rounded-lg border border-[#141747]/15 bg-white px-3.5 text-sm font-medium text-[#141747] focus:border-[#2F38CE] focus:outline-none focus:ring-2 focus:ring-[#2F38CE]/15"
            >
              <option value="default">Featured order</option>
              <option value="followers">Most followers</option>
              <option value="views">Highest avg reel views</option>
            </select>
          </div>
        </div>

        {/* Shortlist banner (inline, zero layout-shift surprise) */}
        {shortlist.length > 0 && (
          <div className="mt-6 flex flex-col gap-3 rounded-xl bg-[#141747] px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-medium">
              <span className="font-semibold text-[#E9BE4A] tabular-nums">
                {shortlist.length}
              </span>{' '}
              {shortlist.length === 1 ? 'creator' : 'creators'} shortlisted for your campaign brief.
            </p>
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onClearShortlist}
                className="text-sm font-medium text-white/75 hover:text-white underline-offset-4 hover:underline whitespace-nowrap"
              >
                Clear
              </button>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#E9BE4A] px-4 py-2 text-sm font-semibold text-[#141747] whitespace-nowrap hover:bg-[#F5D97E] transition-colors"
              >
                Attach to brief
              </a>
            </div>
          </div>
        )}

        {/* Creator cards grid */}
        {filteredCreators.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-white p-12 text-center ring-1 ring-[#141747]/8">
            <p className="text-base font-medium text-[#141747]">
              No creators match “{query}”.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 inline-flex items-center justify-center rounded-lg bg-[#2F38CE] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#252CA8] transition-colors"
            >
              Show all creators
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCreators.map((creator) => {
              const isSelected = shortlist.includes(creator.id);
              return (
                <article
                  key={creator.id}
                  className={`flex flex-col rounded-2xl bg-white p-7 transition-all duration-200 ${
                    isSelected
                      ? 'ring-2 ring-[#2F38CE]'
                      : 'ring-1 ring-[#141747]/8 hover:ring-[#2F38CE]/35'
                  }`}
                >
                  <CreatorAvatar creator={creator} />

                  <div className="mt-5 text-center">
                    {creator.instagramUrl ? (
                      <a
                        href={creator.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 text-sm font-medium text-[#2F38CE] underline underline-offset-4 hover:text-[#252CA8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F38CE]"
                      >
                        <span>{creator.handle}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-[#4D5178]">
                        {creator.handle}
                      </p>
                    )}

                    <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#141747]">
                      {creator.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[#4D5178]">
                      {creator.niche}
                    </p>
                  </div>

                  <dl className="mt-6 flex-1 space-y-3 border-t border-[#141747]/10 pt-5 text-sm">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="shrink-0 text-[#4D5178]">Followers</dt>
                      <dd className="text-right font-semibold text-[#141747] tabular-nums">
                        {creator.followers}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="shrink-0 text-[#4D5178]">Average reel views</dt>
                      <dd className="text-right font-semibold text-[#141747] tabular-nums">
                        {creator.avgReelViews}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="shrink-0 text-[#4D5178]">Engagement rate</dt>
                      <dd
                        className={`text-right font-semibold tabular-nums ${
                          creator.engagementRate === 'To be confirmed'
                            ? 'text-[#4D5178] font-medium'
                            : 'text-[#141747]'
                        }`}
                      >
                        {creator.engagementRate}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="shrink-0 text-[#4D5178]">Audience location</dt>
                      <dd className="text-right font-semibold text-[#141747] leading-snug">
                        {creator.audienceLocation}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="shrink-0 text-[#4D5178]">Audience age</dt>
                      <dd className="text-right font-semibold text-[#141747] leading-snug tabular-nums">
                        {creator.audienceAge}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() => onToggleShortlist(creator.id)}
                    aria-pressed={isSelected}
                    className={`mt-6 inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F38CE] ${
                      isSelected
                        ? 'bg-[#2F38CE] text-white hover:bg-[#252CA8]'
                        : 'bg-[#EAEEFC] text-[#141747] hover:bg-[#DCE2FA]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Shortlisted
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Shortlist for campaign
                      </>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
