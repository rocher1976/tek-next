// The TEK mark (refreshed logo, traced from the original), drawn inline so
// CSS can recolour it: --mark-fg for the letters, --mark-mid for the E's
// middle bar, --mark-arc for the crescent.
export default function TekMark({ className = "" }) {
  return (
    <svg
      className={`tek-mark ${className}`}
      viewBox="108 58 372 214"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="tek-mark-letters"
        d="M112 113H216V148H181V268H142V148H112Z M226 113H352V148H226Z M226 233H352V268H226Z M418 113H469L409 190L475 268H424L362 190Z"
      />
      <path className="tek-mark-mid" d="M226 173H349V208H226Z" />
      <path
        className="tek-mark-arc"
        d="M242 63C214 72 188 92 181 112C176 132 186 152 204 164C214 171 226 175 240 176L268 174C244 170 222 161 212 143C203 125 200 105 207 89C214 77 227 68 242 63Z"
      />
      <path className="tek-mark-arc" d="M314 205C352 202 398 203 436 210C410 216 368 218 344 216C332 214 320 210 314 205Z" />
    </svg>
  );
}
