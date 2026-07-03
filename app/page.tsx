import Image from "next/image";
import { Countdown } from "@/components/Countdown";
import { CopiarAlias } from "@/components/CopiarAlias";
import { Casita } from "@/components/Casita";
import { Monograma } from "@/components/Monograma";
import fotoParque from "@/public/fotos/foto-parque.jpg";
import fotoBanco from "@/public/fotos/foto-banco.jpg";
import fotoRetrato from "@/public/fotos/foto-retrato.jpg";

const MAPS_IGLESIA =
  "https://www.google.com/maps/search/?api=1&query=Iglesia+Le%C3%B3n+XIII+San+Pedro+Nolasco+7890+C%C3%B3rdoba+Argentina";
const MAPS_ESTANCIA =
  "https://www.google.com/maps/search/?api=1&query=Estancia+Victoria+Camino+al+Cerro+Pan+de+Az%C3%BAcar+RP54+Villa+Allende+C%C3%B3rdoba";

function Divisor() {
  return (
    <div className="mx-auto flex w-full max-w-xs items-center gap-4" aria-hidden="true">
      <span className="h-px flex-1 bg-line-soft" />
      <span className="h-1.5 w-1.5 rotate-45 border border-line" />
      <span className="h-px flex-1 bg-line-soft" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 text-center sm:py-24">
      {/* ——— Portada ——— */}
      <section className="space-y-10">
        <Monograma />

        <p className="mx-auto max-w-md font-body italic leading-relaxed text-ink-soft">
          &ldquo;No me ruegues que te deje, y me aparte de tí; porque dondequiera que tú fueres,
          iré yo, y dondequiera que vivieres, viviré.&rdquo;
          <span className="mt-2 block not-italic text-sm">Ruth 1:16</span>
        </p>

        <div className="space-y-6">
          <h1 className="smallcaps font-serif text-4xl font-medium sm:text-5xl">Carolina</h1>
          <div className="mx-auto flex max-w-sm items-center gap-6">
            <span className="h-px flex-1 bg-ink" />
            <span className="font-serif text-3xl">&amp;</span>
            <span className="h-px flex-1 bg-ink" />
          </div>
          <h1 className="smallcaps font-serif text-4xl font-medium sm:text-5xl">Tomás</h1>
        </div>

        <div className="space-y-4">
          <p className="smallcaps text-sm text-ink-soft">2027</p>
          <div className="mx-auto flex items-center justify-center gap-5">
            <span className="smallcaps text-lg">Sábado</span>
            <span className="h-10 w-px bg-ink" />
            <span className="font-serif text-5xl font-medium">10</span>
            <span className="h-10 w-px bg-ink" />
            <span className="smallcaps text-lg">Abril</span>
          </div>
          <Countdown />
        </div>
      </section>

      <div className="my-16 sm:my-20">
        <Divisor />
      </div>

      {/* ——— Ceremonia y fiesta ——— */}
      <section className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-8">
        <div className="space-y-3">
          <p className="font-serif text-3xl">14:30</p>
          <h2 className="smallcaps text-sm leading-relaxed">
            Iglesia de la Comunidad
            <br />
            Mercedaria León XIII
          </h2>
          <p className="font-body italic text-ink-soft">
            Misa — citados todos
            <br />
            San Pedro Nolasco 7890, Córdoba
          </p>
          <a
            href={MAPS_IGLESIA}
            target="_blank"
            rel="noopener noreferrer"
            className="smallcaps inline-block border border-line px-5 py-1.5 text-xs text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            Cómo llegar
          </a>
        </div>

        <div className="space-y-3">
          <p className="font-serif text-3xl">17:00</p>
          <h2 className="smallcaps text-sm leading-relaxed">
            Estancia
            <br />
            Victoria
          </h2>
          <p className="font-body italic text-ink-soft">
            La fiesta
            <br />
            Camino al Cerro Pan de Azúcar,
            <br />
            RP54 KM 1.5, Villa Allende, Córdoba
          </p>
          <a
            href={MAPS_ESTANCIA}
            target="_blank"
            rel="noopener noreferrer"
            className="smallcaps inline-block border border-line px-5 py-1.5 text-xs text-ink-soft transition-colors hover:border-ink hover:text-ink"
          >
            Cómo llegar
          </a>
        </div>
      </section>

      <div className="my-16 sm:my-20">
        <Divisor />
      </div>

      {/* ——— Vestimenta ——— */}
      <section className="space-y-2">
        <h2 className="smallcaps text-sm text-ink-soft">Código de vestimenta</h2>
        <p className="font-serif text-2xl">Formal / Elegante</p>
        <p className="font-body italic text-ink-soft">
          Lo único que pedimos es evitar el blanco — se lo dejamos a la novia.
        </p>
      </section>

      <div className="my-16 sm:my-20">
        <Divisor />
      </div>

      {/* ——— Fotos ——— */}
      <section className="space-y-8">
        <h2 className="smallcaps text-sm text-ink-soft">Nosotros</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div className="col-span-2">
            <Image
              src={fotoRetrato}
              alt="Caro y Tomi"
              className="w-full border border-line-soft p-2 sm:p-3"
              placeholder="blur"
              priority
            />
          </div>
          <Image
            src={fotoParque}
            alt="Caro y Tomi en el parque"
            className="w-full border border-line-soft p-2 sm:p-3"
            placeholder="blur"
          />
          <Image
            src={fotoBanco}
            alt="Caro y Tomi sentados en un banco"
            className="w-full border border-line-soft p-2 sm:p-3"
            placeholder="blur"
          />
        </div>
      </section>

      <div className="my-16 sm:my-20">
        <Divisor />
      </div>

      {/* ——— Regalos ——— */}
      <section className="space-y-8">
        <h2 className="smallcaps text-sm text-ink-soft">Si querés hacernos un regalo</h2>

        <div className="text-ink-soft">
          <Casita />
        </div>

        <div className="mx-auto max-w-md space-y-2">
          <p className="font-serif text-2xl">Ayudanos a armar nuestra casa</p>
          <p className="font-body italic leading-relaxed text-ink-soft">
            El mejor regalo es que nos acompañes ese día. Pero si además querés sumar un
            ladrillo para nuestro nuevo hogar, podés hacerlo acá:
          </p>
        </div>

        <div className="mx-auto max-w-sm border border-line px-8 py-8">
          <CopiarAlias />
        </div>

        <p className="smallcaps text-sm">¡Muchas gracias!</p>
      </section>

      {/* ——— Pie ——— */}
      <footer className="mt-20 space-y-4 sm:mt-28">
        <Divisor />
        <p className="smallcaps text-xs text-ink-soft">Caro &amp; Tomi — 10 · 04 · 2027</p>
      </footer>
    </main>
  );
}
