import { ArrowUpRight, ExternalLink, FileJson } from 'lucide-react';

const APIFY_ACTOR_URL = 'https://apify.com/carved_antenna/b2b-hiring-signal-radar';
const GITHUB_REPO_URL = 'https://github.com/kushwahavars01-a11y/b2b-hiring-signal-radar';
const SAMPLE_JSON_URL =
  'https://github.com/kushwahavars01-a11y/b2b-hiring-signal-radar/blob/main/data/latest-signals.json';

export function ActorsSection() {
  return (
    <section id="actors" className="border-b border-[#222B36] bg-[#0B0F14] scroll-mt-16">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#38BDF8]">First-party automation actor</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F1F5F9] sm:text-4xl">
            Live B2B Signal Tools
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#9AA7B8] sm:text-base">
            Zero-proxy, API-first extractors built for US &amp; UK outbound agencies, n8n/Make builders, and Clay workflows.
          </p>
        </div>

        <article className="mt-10 rounded-xl border border-[#222B36] bg-[#11161D] p-6 transition-colors hover:border-[#313E4E] sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left column: overview */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#38BDF8]">
                Apify Actor · Python 3.12 · Zero Proxy
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl">
                B2B Hiring Signal Radar
              </h3>
              <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#E2E8F0] sm:text-base">
                Multi-ATS hiring-intent &amp; tech-stack extractor with a free n8n workflow JSON.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9AA7B8]">
                Pulls live hiring signals directly from public Greenhouse, Lever, and Ashby JSON APIs—with automatic domain-to-slug resolution and word-boundary keyword matching (HubSpot, Salesforce, RevOps, SOC 2, AI, Kubernetes). No headless browser, no proxies, plus a GitHub Actions Monday cron that keeps sample output fresh.
              </p>
            </div>

            {/* Right column: key specs */}
            <div className="flex flex-col justify-center lg:col-span-5 lg:border-l lg:border-[#222B36] lg:pl-10">
              <dl className="space-y-4 text-xs">
                <div className="border-b border-[#222B36] pb-3.5">
                  <dt className="text-[#7B8A9E]">Best for</dt>
                  <dd className="mt-1 text-sm text-[#CBD5E1]">
                    Outbound agencies, n8n/Make builders &amp; Clay users
                  </dd>
                </div>
                <div className="border-b border-[#222B36] pb-3.5">
                  <dt className="text-[#7B8A9E]">Pricing</dt>
                  <dd className="mt-1 font-mono text-xs tabular-nums leading-relaxed text-[#F1F5F9]">
                    From $3.50–$5.00 / 1,000 signals (Free tier: $5.00/1k · $0.00005/start)
                  </dd>
                </div>
                <div>
                  <dt className="text-[#7B8A9E]">Outputs</dt>
                  <dd className="mt-1 font-mono text-xs leading-relaxed text-[#CBD5E1] break-words">
                    Structured JSON (company_slug, ats, job_title, department, location, matched_signals, job_url, updated_at)
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Actions row */}
          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#222B36] pt-6 sm:gap-4">
            <a
              href={APIFY_ACTOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#F1F5F9] px-5 text-sm font-semibold text-[#0B0F14] whitespace-nowrap shrink-0 transition-colors hover:bg-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#11161D]"
            >
              Run on Apify
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#2A3544] bg-[#0B0F14] px-4 text-sm font-medium text-[#F1F5F9] whitespace-nowrap shrink-0 transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#11161D]"
            >
              Free n8n + GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={SAMPLE_JSON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 px-2 text-sm font-medium text-[#9AA7B8] whitespace-nowrap shrink-0 transition-colors hover:text-[#38BDF8] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm sm:ml-auto"
            >
              <FileJson className="h-3.5 w-3.5" aria-hidden="true" />
              View Sample JSON
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
