import { ExternalLink } from 'lucide-react';
import { SAAS_STACK } from '../data/saasStack';

export function SaasStackSection() {
  return (
    <section id="saas-stack" className="bg-[#0B0F14] scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#38BDF8]">Ready to deploy today</p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
              Turnkey AI SaaS Stack
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9AA7B8] sm:text-base">
              Skip GPU ops where managed tools win immediately. These four platforms cover calendar defense, meeting intelligence, audio workflows, and executive decks.
            </p>
          </div>
          <p className="text-xs text-[#7B8A9E] whitespace-nowrap shrink-0">Partner links disclosed below</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SAAS_STACK.map((tool) => (
            <article
              key={tool.id}
              className="flex flex-col justify-between rounded-xl border border-[#222B36] bg-[#11161D] p-6 transition-colors hover:border-[#313E4E] sm:p-7"
            >
              <div>
                <p className="text-xs font-medium text-[#38BDF8]">{tool.category}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F1F5F9]">
                  {tool.name}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[#E2E8F0]">
                  {tool.tagline}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9AA7B8]">
                  {tool.description}
                </p>

                <dl className="mt-5 space-y-2 border-t border-[#222B36] pt-4 text-xs">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="text-[#7B8A9E] shrink-0">Best for</dt>
                    <dd className="text-[#CBD5E1] sm:text-right">{tool.bestFor}</dd>
                  </div>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
                    <dt className="text-[#7B8A9E] shrink-0">Reported impact</dt>
                    <dd className="font-mono tabular-nums text-[#F1F5F9] sm:text-right">
                      {tool.typicalSavings}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6">
                <a
                  href={tool.affiliateUrl}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#2A3544] bg-[#0B0F14] px-4 text-sm font-medium text-[#F1F5F9] whitespace-nowrap shrink-0 transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  Visit {tool.name}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
