import { Link } from "react-router-dom";

export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3 L28 16 L16 29 L4 16 Z" fill="none" stroke="#C6A66B" strokeWidth="1.6" />
      <path d="M16 8 L23 16 L16 24 L9 16 Z" fill="#29213D" stroke="#C6A66B" strokeOpacity="0.5" />
      <circle cx="16" cy="16" r="2.6" fill="#A9C5DB" />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 rounded-md" aria-label="StoryVerse — back to the universe gateway">
      <BrandMark />
      {!compact && (
        <span className="font-display text-lg font-semibold tracking-tight text-ink">
          Story<span className="text-gold">Verse</span>
        </span>
      )}
    </Link>
  );
}

export const DISCLAIMER =
  "Unofficial fan exploration concept. All referenced fictional properties belong to their respective rights holders.";
