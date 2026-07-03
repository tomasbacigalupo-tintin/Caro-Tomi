export function Monograma() {
  return (
    <svg
      viewBox="0 0 220 90"
      className="mx-auto w-40 text-ink-soft sm:w-48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* rama izquierda */}
      <path d="M96 45 C78 45 66 38 58 24" />
      <path d="M70 40 C64 38 60 34 58 28" strokeWidth="0.9" opacity="0.75" />
      <path d="M78 34 C73 31 70 27 68 21" strokeWidth="0.9" opacity="0.75" />
      <path d="M86 27 C82 24 80 20 79 15" strokeWidth="0.9" opacity="0.75" />
      {/* rama derecha (espejada) */}
      <path d="M124 45 C142 45 154 38 162 24" />
      <path d="M150 40 C156 38 160 34 162 28" strokeWidth="0.9" opacity="0.75" />
      <path d="M142 34 C147 31 150 27 152 21" strokeWidth="0.9" opacity="0.75" />
      <path d="M134 27 C138 24 140 20 141 15" strokeWidth="0.9" opacity="0.75" />
    </svg>
  );
}
