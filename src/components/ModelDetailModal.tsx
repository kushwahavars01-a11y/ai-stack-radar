import { useEffect, useRef } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { AIModel } from '../types/models';
import { formatFullNumber } from '../utils/format';
import { getReadableTaskLabel } from '../utils/modelFilter';

interface ModelDetailModalProps {
  model: AIModel | null;
  onClose: () => void;
}

export function ModelDetailModal({ model, onClose }: ModelDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!model) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [model, onClose]);

  if (!model) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06090D]/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="model-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#313E4E] bg-[#11161D] shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#222B36] px-6 py-4 sm:px-7">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#7B8A9E]">
              <span className="text-[#38BDF8]">{getReadableTaskLabel(model.pipeline_tag)}</span>
              <span aria-hidden="true">·</span>
              <span>{model.author}</span>
              <span aria-hidden="true">·</span>
              <span>Updated {model.last_synced}</span>
            </div>
            <h2
              id="model-modal-title"
              className="mt-1.5 font-display text-2xl font-bold text-[#F1F5F9] sm:text-3xl"
            >
              {model.name}
            </h2>
            <p className="mt-0.5 font-mono text-xs text-[#7B8A9E] break-all">{model.id}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close model details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#222B36] text-[#9AA7B8] transition-colors hover:border-[#313E4E] hover:bg-[#19222E] hover:text-[#F1F5F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-6 py-5 sm:px-7">
          {/* Headline & Summary */}
          <div>
            <p className="text-base font-semibold leading-snug text-[#F1F5F9] sm:text-lg">{model.headline}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#9AA7B8]">
              {model.summary}
            </p>
          </div>

          {/* Community Metrics */}
          <dl className="mt-5 grid grid-cols-2 gap-6 border-y border-[#222B36] py-4">
            <div>
              <dt className="text-xs font-medium text-[#7B8A9E]">Community Likes</dt>
              <dd className="mt-1 font-mono text-xl font-medium tabular-nums text-[#F1F5F9] sm:text-2xl">
                {formatFullNumber(model.likes)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[#7B8A9E]">Total Downloads</dt>
              <dd className="mt-1 font-mono text-xl font-medium tabular-nums text-[#F1F5F9] sm:text-2xl">
                {formatFullNumber(model.downloads)}
              </dd>
            </div>
          </dl>

          {/* Best Business Use Cases */}
          <div className="mt-5">
            <h3 className="font-display text-sm font-semibold text-[#F1F5F9]">
              Best Business Use Cases
            </h3>
            <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
              {model.best_use_cases.map((useCase, idx) => (
                <li key={idx} className="flex gap-3">
                  <span aria-hidden="true" className="font-mono text-xs text-[#38BDF8] pt-0.5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pros & Limitations */}
          <div className="mt-5 grid grid-cols-1 gap-6 border-t border-[#222B36] pt-5 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-sm font-semibold text-[#F1F5F9]">Pros</h3>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#9AA7B8]">
                {model.pros.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span aria-hidden="true" className="text-[#34D399] font-semibold">
                      +
                    </span>
                    <span className="text-[#CBD5E1]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-[#F1F5F9]">Limitations</h3>
              <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-[#9AA7B8]">
                {model.limitations.map((item, idx) => (
                  <li key={idx} className="flex gap-2.5">
                    <span aria-hidden="true" className="text-[#F59E0B] font-semibold">
                      −
                    </span>
                    <span className="text-[#CBD5E1]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-5 border-t border-[#222B36] pt-5">
            <h3 className="font-display text-sm font-semibold text-[#F1F5F9]">
              Frequently Asked Question
            </h3>
            <p className="mt-2 text-sm font-medium text-[#F1F5F9]">{model.faq_q}</p>
            <p className="mt-1 text-sm leading-relaxed text-[#9AA7B8]">{model.faq_a}</p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-[#222B36] bg-[#0D1218] px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center justify-center rounded-md border border-[#2A3544] px-5 text-sm font-medium text-[#E2E8F0] transition-colors hover:bg-[#19222E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            Close
          </button>

          <a
            href={model.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#F1F5F9] px-5 text-sm font-semibold text-[#0B0F14] transition-colors hover:bg-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            View on Hugging Face
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
