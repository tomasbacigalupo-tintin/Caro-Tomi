"use client";

import { useState } from "react";

const ALIAS = "tomas.bacigalupo";

export function CopiarAlias() {
  const [copiado, setCopiado] = useState(false);

  async function copiar() {
    try {
      await navigator.clipboard.writeText(ALIAS);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      // Si el navegador no permite copiar, el alias queda visible igual.
    }
  }

  return (
    <div className="inline-flex flex-col items-center gap-3">
      <p className="font-serif text-2xl tracking-wide">{ALIAS}</p>
      <button
        onClick={copiar}
        className="smallcaps border border-line px-6 py-2 text-xs text-ink-soft transition-colors hover:border-ink hover:text-ink"
      >
        {copiado ? "¡Copiado!" : "Copiar alias"}
      </button>
    </div>
  );
}
