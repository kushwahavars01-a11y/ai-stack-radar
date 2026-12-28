export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#222B36] bg-[#0B0F14]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:gap-8 lg:px-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#F1F5F9] whitespace-nowrap shrink-0 transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F14] rounded-sm"
        >
          AI Stack Radar
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9AA7B8]">
          <a
            href="#models"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F1F5F9] hover:underline underline-offset-8 decoration-[#38BDF8]/70 focus-visible:outline-none focus-visible:text-[#F1F5F9]"
          >
            Models
          </a>
          <a
            href="#roi-calculator"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F1F5F9] hover:underline underline-offset-8 decoration-[#38BDF8]/70 focus-visible:outline-none focus-visible:text-[#F1F5F9]"
          >
            ROI Calculator
          </a>
          <a
            href="#actors"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F1F5F9] hover:underline underline-offset-8 decoration-[#38BDF8]/70 focus-visible:outline-none focus-visible:text-[#F1F5F9]"
          >
            Actors
          </a>
          <a
            href="#saas-stack"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F1F5F9] hover:underline underline-offset-8 decoration-[#38BDF8]/70 focus-visible:outline-none focus-visible:text-[#F1F5F9]"
          >
            SaaS Stack
          </a>
        </nav>

        {/* Zone 3: Single primary CTA */}
        <a
          href="#roi-calculator"
          className="inline-flex h-10 items-center justify-center rounded-md bg-[#F1F5F9] px-4 text-sm font-semibold text-[#0B0F14] whitespace-nowrap shrink-0 transition-colors hover:bg-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F14]"
        >
          Calculate ROI
        </a>
      </div>
    </header>
  );
}
