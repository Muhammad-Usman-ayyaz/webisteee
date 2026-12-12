import type { ServiceIcon as Kind } from "@/lib/content";

/** Line icons whose strokes re-draw when the parent is hovered or active (see .icon-draw in globals.css). */
export default function ServiceIcon({ kind, className = "" }: { kind: Kind; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className={`icon-draw ${className}`}>
      {kind === "web" && (
        <g {...common}>
          <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <path d="M9 13.5l-2 1.75L9 17M15 13.5l2 1.75L15 17" />
        </g>
      )}
      {kind === "ai" && (
        <g {...common}>
          <path d="M12 3.5l1.8 4.7 4.7 1.8-4.7 1.8L12 16.5l-1.8-4.7L5.5 10l4.7-1.8z" />
          <path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
        </g>
      )}
      {kind === "software" && (
        <g {...common}>
          <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
          <path d="M17 13.5v7M13.5 17h7" />
        </g>
      )}
      {kind === "automation" && (
        <g {...common}>
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="12" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <path d="M8.5 6h3a4 4 0 0 1 4 4v0M8.5 18h3a4 4 0 0 0 4-4v0" />
        </g>
      )}
      {kind === "commerce" && (
        <g {...common}>
          <path d="M3.5 4.5h2.2l2.1 10.2h10.4l2-7.2H7" />
          <circle cx="9.5" cy="19" r="1.4" />
          <circle cx="16.5" cy="19" r="1.4" />
        </g>
      )}
      {kind === "transform" && (
        <g {...common}>
          <path d="M4 18.5c3-1 4.5-4 6.5-7.5S15 4.5 20 4.5" />
          <polyline points="16.5,3 20,4.5 18.5,8" />
          <circle cx="4.5" cy="18.5" r="1.5" />
        </g>
      )}
    </svg>
  );
}
