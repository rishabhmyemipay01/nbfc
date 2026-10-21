import { TriangleAlert } from 'lucide-react';
import { PLACEHOLDER_TEXT } from '@/config/company';

interface PlaceholderProps {
  label?: string;
}

/** Inline marker for official information that has not yet been supplied. */
export function Placeholder({ label }: PlaceholderProps) {
  return (
    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-sm font-medium text-amber-900">
      {label ? `[${label} – to be provided]` : PLACEHOLDER_TEXT}
    </span>
  );
}

interface ReviewNoticeProps {
  children: string;
}

/** Block notice flagging content that needs company review before public launch. */
export function ReviewNotice({ children }: ReviewNoticeProps) {
  return (
    <div
      role="note"
      className="flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
    >
      <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <p>
        <strong className="font-semibold">Content pending review: </strong>
        {children}
      </p>
    </div>
  );
}
