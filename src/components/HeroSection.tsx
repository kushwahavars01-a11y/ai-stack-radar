import { useState } from 'react';
import { Search, X } from 'lucide-react';
import type { TaskFilter } from '../types/models';
import { TASK_FILTER_OPTIONS } from '../utils/modelFilter';

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeTask: TaskFilter;
  onTaskChange: (task: TaskFilter) => void;
  totalModels: number;
  matchingCount: number;
}

const HERO_IMAGE_SRC = '/src/assets/images/radar_hero_visual_1798367243085.jpg';

export function HeroSection({
  searchQuery,
  onSearchChange,
  activeTask,
  onTaskChange,
  totalModels,
  matchingCount,
}: HeroSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="top" className="border-b border-[#222B36] bg-[#0B0F14]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline + live search and task filters */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-[#38BDF8]">
              Open-source AI intelligence for US &amp; UK teams
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.06] text-[#F1F5F9]">
              Track the open models worth deploying.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9AA7B8] sm:text-lg">
              Compare production-ready Hugging Face weights by real engineering trade-offs, quantify annual workflow savings in USD, and pair self-hosted models with proven SaaS tools.
            </p>

            {/* Live Search Bar */}
            <div className="mt-8">
              <label htmlFor="model-search" className="sr-only">
                Search models by name or pipeline task
              </label>
              <div className="relative flex items-center">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 h-4 w-4 text-[#7B8A9E]"
                />
                <input
                  id="model-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => onSearchChange(event.target.value)}
                  placeholder="Search models or task (e.g. llama, audio)"
                  className="h-12 w-full rounded-lg border border-[#2A3544] bg-[#11161D] pl-11 pr-11 text-sm text-[#F1F5F9] placeholder-[#7B8A9E] transition-colors focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/25 sm:text-base"
                />
                {searchQuery.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search query"
                    className="absolute right-2 flex h-8 w-8 items-center justify-center rounded-md text-[#9AA7B8] transition-colors hover:bg-[#1E2631] hover:text-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Pipeline Task Segmented Filter Controls */}
              <div
                role="group"
                aria-label="Filter models by pipeline task"
                className="mt-4 flex flex-wrap items-center gap-2"
              >
                {TASK_FILTER_OPTIONS.map((option) => {
                  const isActive = activeTask === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => onTaskChange(option.value)}
                      aria-pressed={isActive}
                      className={`h-10 rounded-md border px-3.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F14] ${
                        isActive
                          ? 'border-[#38BDF8] bg-[#38BDF8]/12 text-[#F1F5F9]'
                          : 'border-[#222B36] bg-[#11161D] text-[#9AA7B8] hover:border-[#313E4E] hover:text-[#F1F5F9]'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 font-mono text-xs tabular-nums text-[#7B8A9E]">
                Showing {matchingCount} of {totalModels} curated open-source models
                {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
              </p>
            </div>
          </div>

          {/* Right column: Bespoke dark studio radar asset with zero-broken-image fallback */}
          <div className="relative overflow-hidden rounded-xl border border-[#222B36] bg-[#11161D] min-h-[240px] lg:col-span-5 lg:min-h-full">
            {!imageFailed ? (
              <>
                <img
                  src={HERO_IMAGE_SRC}
                  alt="Concentric dark anodized radar rings and optical lenses representing open-source AI model tracking"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F14]/80 via-[#0B0F14]/15 to-transparent"
                />
              </>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#11161D] via-[#0F1822] to-[#0B0F14] p-8">
                <svg
                  viewBox="0 0 240 240"
                  className="h-44 w-44 text-[#38BDF8]/40"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="120" cy="120" r="102" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="120" cy="120" r="72" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="120" cy="120" r="42" stroke="currentColor" strokeWidth="1.2" />
                  <line x1="18" y1="120" x2="222" y2="120" stroke="currentColor" strokeWidth="0.8" />
                  <line x1="120" y1="18" x2="120" y2="222" stroke="currentColor" strokeWidth="0.8" />
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
