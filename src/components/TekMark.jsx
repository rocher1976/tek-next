// The TEK mark (refreshed logo, traced from the original), drawn inline so
// CSS can recolour it: --mark-fg for the letters, --mark-mid for the E's
// middle bar and --mark-arc for the silver crescent. The crescent's two
// silver gradients get ids from `id`, which must be unique on the page.
export default function TekMark({ className = "", id = "tek" }) {
  return (
    <svg
      className={`tek-mark ${className}`}
      viewBox="108 58 372 214"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-silver`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d5dbe2" />
          <stop offset="0.55" stopColor="#a3adb9" />
          <stop offset="1" stopColor="#7d8896" />
        </linearGradient>
        <linearGradient id={`${id}-silver-light`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f1f4f7" />
          <stop offset="0.55" stopColor="#c9d1da" />
          <stop offset="1" stopColor="#a6b0bc" />
        </linearGradient>
      </defs>
      <path
        className="tek-mark-letters"
        d="M112 113H216V148H181V268H142V148H112Z M226 113H352V148H226Z M226 233H352V268H226Z M418 113H469L409 190L475 268H424L362 190Z"
      />
      <path className="tek-mark-mid" d="M226 173H349V208H226Z" />
      <path
        className="tek-mark-arc"
        d="M242 63C214 72 188 92 181 112C176 132 186 152 204 164C214 171 226 175 240 176L268 174C246 169 225 160 214 146C201 128 195 106 203 89C211 76 226 68 242 63Z"
      />
      <path className="tek-mark-arc" d="M314 205C352 201 398 202 436 210C410 220 368 223 344 219C330 216 320 211 314 205Z" />
    </svg>
  );
}
