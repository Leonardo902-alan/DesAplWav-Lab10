import Image from "next/image";
import Link from "next/link";
import type { Character } from "@/types/rickandmorty";

interface CharacterDetailProps {
  character: Character;
}

const statusBadge: Record<string, string> = {
  Alive: "bg-green-500/20 text-green-400 border-green-500/50",
  Dead: "bg-red-500/20 text-red-400 border-red-500/50",
  unknown: "bg-gray-500/20 text-gray-400 border-gray-500/50",
};

/** Extrae el número de episodio desde la URL de la API */
function getEpisodeNumber(url: string): string {
  const parts = url.split("/");
  return parts[parts.length - 1] ?? url;
}

export default function CharacterDetail({ character }: CharacterDetailProps) {
  const createdDate = new Date(character.created).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <article className="animate-slide-up overflow-hidden rounded-2xl border border-gray-700/50 bg-portal-card shadow-xl">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="relative aspect-square lg:aspect-auto lg:min-h-[480px]">
          <Image
            src={character.image}
            alt={character.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div className="flex flex-col justify-center p-6 lg:p-10">
          <Link
            href="/characters"
            className="mb-4 inline-flex text-sm text-portal-blue hover:underline"
          >
            ← Volver al listado
          </Link>

          <h1 className="text-3xl font-bold text-white md:text-4xl">
            {character.name}
          </h1>

          <span
            className={`mt-3 inline-block w-fit rounded-full border px-4 py-1 text-sm font-medium ${statusBadge[character.status] ?? statusBadge.unknown}`}
          >
            {character.status}
          </span>

          <dl className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DetailItem label="Especie" value={character.species} />
            <DetailItem label="Género" value={character.gender} />
            <DetailItem label="Tipo" value={character.type || "N/A"} />
            <DetailItem label="Origen" value={character.origin.name} />
            <DetailItem label="Ubicación" value={character.location.name} />
            <DetailItem label="Creado" value={createdDate} />
          </dl>

          <section className="mt-8">
            <h2 className="mb-3 text-lg font-semibold text-portal-green">
              Episodios ({character.episode.length})
            </h2>
            <ul className="max-h-48 overflow-y-auto rounded-lg border border-gray-700 bg-portal-dark/50 p-4">
              {character.episode.map((epUrl) => (
                <li
                  key={epUrl}
                  className="border-b border-gray-800 py-2 text-sm text-gray-300 last:border-0"
                >
                  Episodio #{getEpisodeNumber(epUrl)}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-portal-dark/60 p-4 transition-colors hover:bg-portal-dark">
      <dt className="text-xs uppercase tracking-wide text-gray-500">{label}</dt>
      <dd className="mt-1 font-medium text-white">{value}</dd>
    </div>
  );
}
