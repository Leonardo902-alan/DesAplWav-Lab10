import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCharacterById, getStaticCharacterIds } from "@/lib/api";
import CharacterDetail from "@/components/CharacterDetail";

export const revalidate = 864000;

interface PageProps {
  params: Promise<{ id: string }>;
}

/** Rutas estáticas pre-generadas en build (ISR) */
export function generateStaticParams() {
  return getStaticCharacterIds();
}

/** Metadatos dinámicos por personaje */
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;

  try {
    const character = await getCharacterById(id);
    return {
      title: `${character.name} | Rick and Morty`,
      description: `${character.name} - ${character.species} - ${character.status}`,
      openGraph: {
        images: [character.image],
      },
    };
  } catch {
    return {
      title: "Personaje no encontrado",
    };
  }
}

export default async function CharacterPage({ params }: PageProps) {
  const { id } = await params;

  try {
    const character = await getCharacterById(id);
    return (
      <div className="mx-auto max-w-6xl">
        <CharacterDetail character={character} />
      </div>
    );
  } catch (err) {
    if (err instanceof Error && err.message === "NOT_FOUND") {
      notFound();
    }
    throw err;
  }
}
