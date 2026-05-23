import Image from "next/image";
import Link from "next/link";
import type { Character } from "@/types/rickandmorty";

interface CharacterCardProps {
  character: Character;
  priority?: boolean;
}

const statusColors: Record<string, string> = {
  Alive: "bg-green-500",
  Dead: "bg-red-500",
  unknown: "bg-gray-500",
};

export default function CharacterCard({
  character,
  priority = false,
}: CharacterCardProps) {
  return (
    <Link
      href={`/characters/${character.id}`}
      className="group block animate-fade-in"
    >
      <article className="card-glow overflow-hidden rounded-xl border border-gray-700/50 bg-portal-card">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={character.image}
            alt={character.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            priority={priority}
          />
          <span
            className={`absolute right-3 top-3 h-3 w-3 rounded-full ${statusColors[character.status] ?? "bg-gray-500"}`}
            title={character.status}
          />
        </div>
        <div className="p-4">
          <h2 className="truncate text-lg font-semibold text-white group-hover:text-portal-green transition-colors">
            {character.name}
          </h2>
          <dl className="mt-2 space-y-1 text-sm text-gray-400">
            <div className="flex justify-between">
              <dt>Especie</dt>
              <dd className="text-gray-200">{character.species}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Género</dt>
              <dd className="text-gray-200">{character.gender}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Estado</dt>
              <dd className="text-gray-200">{character.status}</dd>
            </div>
          </dl>
        </div>
      </article>
    </Link>
  );
}
