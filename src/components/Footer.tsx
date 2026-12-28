export function Footer() {
  return (
    <footer className="border-t border-[#222B36] bg-[#090C11]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-base font-bold text-[#F1F5F9]">AI Stack Radar</p>
            <p className="mt-1 text-xs text-[#7B8A9E]">
              Independent open-source model directory and ROI tooling for US &amp; UK teams.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-6 text-sm text-[#9AA7B8]">
            <a href="#models" className="transition-colors hover:text-[#F1F5F9]">
              Models
            </a>
            <a href="#roi-calculator" className="transition-colors hover:text-[#F1F5F9]">
              ROI Calculator
            </a>
            <a href="#actors" className="transition-colors hover:text-[#F1F5F9]">
              Actors
            </a>
            <a href="#saas-stack" className="transition-colors hover:text-[#F1F5F9]">
              SaaS Stack
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-[#222B36] pt-6 text-xs leading-relaxed text-[#7B8A9E]">
          <p>
            Affiliate Disclosure: Some links in the Turnkey AI SaaS Stack section are placeholder partner links marked with{' '}
            <code className="font-mono text-[#9AA7B8]">rel=&quot;nofollow sponsored noopener&quot;</code>. AI Stack Radar may earn a referral commission at no additional cost to you if you purchase through partner links.
          </p>
          <p className="mt-2">© {new Date().getFullYear()} AI Stack Radar. Model metrics sourced from Hugging Face.</p>
        </div>
      </div>
    </footer>
  );
}
