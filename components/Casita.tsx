export function Casita() {
  return (
    <svg
      viewBox="0 0 240 200"
      className="mx-auto w-48 sm:w-56"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* techo */}
      <path d="M52 96 L120 40 L188 96" />
      {/* chimenea */}
      <path d="M156 70 L156 52 L168 52 L168 80" />
      {/* humo */}
      <path d="M162 44 C158 38 166 34 162 28" strokeWidth="1.2" opacity="0.6" />
      {/* paredes */}
      <path d="M64 96 L64 168 L176 168 L176 96" />
      {/* puerta */}
      <path d="M108 168 L108 126 C108 118 132 118 132 126 L132 168" />
      {/* ventana redonda con corazón */}
      <circle cx="94" cy="112" r="10" />
      <path
        d="M94 116 C91 113 89 111 89 109 C89 106 93 106 94 109 C95 106 99 106 99 109 C99 111 97 113 94 116 Z"
        strokeWidth="1.2"
      />
      {/* ventana derecha */}
      <rect x="140" y="104" width="18" height="16" />
      <path d="M149 104 L149 120 M140 112 L158 112" strokeWidth="1" opacity="0.7" />
      {/* piso */}
      <path d="M36 168 L204 168" />
      {/* arbolito */}
      <path d="M210 168 L210 150" />
      <path d="M210 150 C202 150 200 138 208 136 C204 128 216 124 218 132 C226 130 228 142 220 144 C224 150 216 154 210 150 Z" strokeWidth="1.2" />
      {/* pasto */}
      <path d="M44 168 C46 164 48 164 50 168 M58 168 C60 164 62 164 64 168" strokeWidth="1" opacity="0.6" />
    </svg>
  );
}
