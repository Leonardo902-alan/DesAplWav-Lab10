import { getCharacters } from "@/lib/api";
import CharactersClient from "@/components/CharactersClient";

// ISR: regeneración estática cada 864000 segundos (SSG + revalidación)
export const revalidate = 864000;

/**
 * Página de personajes con datos pre-renderizados (SSG/ISR).
 * fetch con next.revalidate habilita SSR en solicitudes tras expirar el caché.
 */
export default async function CharactersPage() {
  const data = await getCharacters(1);

  return (
    <div className="space-y-8">
      <header className="text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-portal-green via-portal-blue to-portal-green bg-clip-text text-transparent md:text-5xl">
          Personajes
        </h1>
        <p className="mt-2 text-gray-400">
          Explora el multiverso — {data.info.count} personajes en total
        </p>
      </header>

      <CharactersClient initialCharacters={data.results} />
    </div>
  );
}
