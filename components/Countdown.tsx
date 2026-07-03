"use client";

import { useEffect, useState } from "react";

const FECHA_BODA = new Date("2027-04-10T14:30:00-03:00");

export function Countdown() {
  const [dias, setDias] = useState<number | null>(null);

  useEffect(() => {
    const calcular = () =>
      setDias(Math.max(0, Math.ceil((FECHA_BODA.getTime() - Date.now()) / 86_400_000)));
    calcular();
    const id = setInterval(calcular, 60_000);
    return () => clearInterval(id);
  }, []);

  if (dias === null) return <div className="h-6" />;

  return (
    <p className="smallcaps text-sm text-ink-soft">
      {dias > 0 ? `Faltan ${dias} días` : "¡Hoy nos casamos!"}
    </p>
  );
}
