import { ArrowUpRight } from 'lucide-react';
import type { AIModel, SortOption } from '../types/models';
import { formatCompactNumber } from '../utils/format';
import { getReadableTaskLabel } from '../utils/modelFilter';

interface ModelDirectoryProps {
  models: AIModel[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onSelectModel: (model: AIModel) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
}

export function ModelDirectory({
  models,
  isLoading,
  error,
  onRetry,
  sortBy,
  onSortChange,
  onSelectModel,
  onResetFilters,
  hasActiveFilters,
}: ModelDirectoryProps) {
  return (
    <section id="models" className="border-b border-[#222B36] bg-[#0B0F14] scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 border-b border-[#222B36] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
              Model Directory
            </h2>
            <p className="mt-1.5 text-sm text-[#9AA7B8] sm:text-base">
              Select any model to review business use cases, trade-offs, deployment FAQ, and weights.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <label htmlFor="sort-models" className="text-sm text-[#9AA7B8] whitespace-nowrap shrink-0">
              Sort by
            </label>
            <div className="relative">
              <select
                id="sort-models"
                value={sortBy}
                onChange={(event) => onSortChange(event.target.value as SortOption)}
                className="h-10 appearance-none rounded-md border border-[#2A3544] bg-[#11161D] pl-3.5 pr-9 text-sm font-medium text-[#F1F5F9] transition-colors focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/25"
              >
                <option value="likes">Most Liked</option>
                <option value="downloads">Most Downloaded</option>
                <option value="name">Name (A–Z)</option>
              </select>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9AA7B8]"
              >
                <path
                  d="M4 6l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Loading skeleton */}
        {isLoading && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="flex h-64 flex-col justify-between rounded-xl border border-[#222B36] bg-[#11161D] p-6"
              >
                <div className="space-y-3">
                  <div className="h-3.5 w-36 rounded bg-[#1C2430]" />
                  <div className="h-6 w-48 rounded bg-[#1C2430]" />
                  <div className="h-4 w-full rounded bg-[#1C2430]" />
                  <div className="h-4 w-5/6 rounded bg-[#1C2430]" />
                </div>
                <div className="h-4 w-full border-t border-[#222B36] pt-4">
                  <div className="h-3.5 w-40 rounded bg-[#1C2430]" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {!isLoading && error && (
          <div className="mt-8 rounded-xl border border-[#3B2629] bg-[#161216] p-8 text-center">
            <h3 className="font-display text-lg font-semibold text-[#F1F5F9]">
              Unable to load model directory
            </h3>
            <p className="mt-2 text-sm text-[#9AA7B8]">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-5 inline-flex h-10 items-center justify-center rounded-md bg-[#F1F5F9] px-5 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              Retry loading
            </button>
          </div>
        )}

        {/* Empty filter state */}
        {!isLoading && !error && models.length === 0 && (
          <div className="mt-8 rounded-xl border border-[#222B36] bg-[#11161D] px-6 py-14 text-center">
            <h3 className="font-display text-xl font-semibold text-[#F1F5F9]">
              No matching models found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#9AA7B8]">
              Try searching for another model family like DeepSeek, Llama, Qwen, Whisper, or clear your task filter.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-6 inline-flex h-10 items-center justify-center rounded-md bg-[#F1F5F9] px-5 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                Reset filters
              </button>
            )}
          </div>
        )}

        {/* Model Directory Grid */}
        {!isLoading && !error && models.length > 0 && (
          <div
            data-testid="model-grid"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {models.map((model) => (
              <button
                key={model.id}
                type="button"
                onClick={() => onSelectModel(model)}
                className="group flex h-full flex-col justify-between rounded-xl border border-[#222B36] bg-[#11161D] p-6 text-left transition-colors duration-150 hover:border-[#38BDF8]/60 hover:bg-[#161D26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F14]"
              >
                <div>
                  {/* Quiet unboxed metadata line (no pills) */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#7B8A9E]">
                    <span className="text-[#38BDF8]">{getReadableTaskLabel(model.pipeline_tag)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{model.author}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold leading-snug text-[#F1F5F9] group-hover:text-white">
                    {model.name}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-[#7B8A9E] truncate">{model.id}</p>

                  <p className="mt-4 text-sm font-medium leading-relaxed text-[#E2E8F0]">
                    {model.headline}
                  </p>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#9AA7B8]">
                    {model.summary}
                  </p>
                </div>

                {/* Single hairline metric footer row */}
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#222B36] pt-4">
                  <div className="flex items-center gap-3 font-mono text-xs tabular-nums text-[#9AA7B8]">
                    <span>
                      <strong className="font-medium text-[#F1F5F9]">
                        {formatCompactNumber(model.likes)}
                      </strong>{' '}
                      likes
                    </span>
                    <span aria-hidden="true" className="text-[#3A4656]">
                      ·
                    </span>
                    <span>
                      <strong className="font-medium text-[#F1F5F9]">
                        {formatCompactNumber(model.downloads)}
                      </strong>{' '}
                      downloads
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9AA7B8] whitespace-nowrap shrink-0 transition-colors group-hover:text-[#38BDF8]">
                    Details
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
