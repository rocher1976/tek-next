// The TEK mark (refreshed logo), drawn inline so CSS can recolour it:
// --mark-fg for the letters, --mark-mid for the E bar, --mark-arc for the arc.
export default function TekMark({ className = "" }) {
  return (
    <svg
      className={`tek-mark ${className}`}
      viewBox="-6 -24 247 128"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="tek-mark-letters"
        d="M0 0H74V22H48V100H26V22H0Z M84 0H146V22H106V39H84Z M84 61H106V78H146V100H84Z M156 0H178V39L208 0H235L197 50L235 100H208L178 61V100H156Z"
      />
      <rect className="tek-mark-mid" x="110" y="39" width="36" height="22" rx="2" />
      <path
        className="tek-mark-arc"
        d="M99 -19C80 -5 82 33 104 47C122 58 150 61 170 55"
        fill="none"
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  );
}
