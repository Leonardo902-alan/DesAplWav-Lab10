"use client";

import { useCallback, useState } from "react";
import type { Character } from "@/types/rickandmorty";
import CharacterCard from "@/components/CharacterCard";
import SearchCharacters from "@/components/SearchCharacters";

interface CharactersClientProps {
  initialCharacters: Character[];
}

export default function CharactersClient({
  initialCharacters,
}: CharactersClientProps) {
  const [characters, setCharacters] = useState<Character[]>(initialCharacters);
  const [loading, setLoading] = useState(false);

  const handleResultsChange = useCallback((results: Character[]) => {
    setCharacters(results);
  }, []);

  const handleLoadingChange = useCallback((isLoading: boolean) => {
    setLoading(isLoading);
  }, []);

  return (
    <>
      <SearchCharacters
        initialCharacters={initialCharacters}
        onResultsChange={handleResultsChange}
        onLoadingChange={handleLoadingChange}
      />

      {loading && (
        <div className="mb-6 flex justify-center py-8">
          <div
            className="h-10 w-10 animate-spin rounded-full border-4 border-portal-green border-t-transparent"
            role="status"
            aria-label="Cargando"
          />
        </div>
      )}

      {!loading && (
        <>
          <p className="mb-4 text-sm text-gray-400">
            {characters.length} personaje(s)
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {characters.length === 0 ? (
              <p className="col-span-full py-12 text-center text-gray-500">
                No hay personajes que coincidan con la búsqueda.
              </p>
            ) : (
              characters.map((character) => (
                <CharacterCard
                  key={character.id}
                  character={character}
                  priority={false}
                />
              ))
            )}
          </div>
        </>
      )}
    </>
  );
}
