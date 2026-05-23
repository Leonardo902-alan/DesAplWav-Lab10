"use client";

import { useEffect, useState } from "react";
import { searchCharacters } from "@/lib/api";
import type { Character } from "@/types/rickandmorty";
import SearchBar from "@/components/SearchBar";
import Filters from "@/components/Filters";

interface SearchCharactersProps {
  initialCharacters: Character[];
  onResultsChange: (characters: Character[]) => void;
  onLoadingChange: (loading: boolean) => void;
}

/** Búsqueda CSR en tiempo real con filtros name, status, gender, type */
export default function SearchCharacters({
  initialCharacters,
  onResultsChange,
  onLoadingChange,
}: SearchCharactersProps) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("all");
  const [gender, setGender] = useState("all");
  const [type, setType] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const hasFilters =
      name.trim() || status !== "all" || gender !== "all" || type.trim();

    if (!hasFilters) {
      onResultsChange(initialCharacters);
      onLoadingChange(false);
      setError(null);
      return;
    }

    const controller = new AbortController();

    const fetchResults = async () => {
      onLoadingChange(true);
      setError(null);

      try {
        const data = await searchCharacters({
          name: name || undefined,
          status: status !== "all" ? status : undefined,
          gender: gender !== "all" ? gender : undefined,
          type: type || undefined,
        });
        if (!controller.signal.aborted) {
          onResultsChange(data.results);
        }
      } catch {
        if (!controller.signal.aborted) {
          setError("No se pudieron cargar los resultados.");
          onResultsChange([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          onLoadingChange(false);
        }
      }
    };

    const timeoutId = setTimeout(fetchResults, 400);

    return () => {
      controller.abort();
      clearTimeout(timeoutId);
    };
  }, [
    name,
    status,
    gender,
    type,
    initialCharacters,
    onResultsChange,
    onLoadingChange,
  ]);

  return (
    <section className="mb-10 space-y-4">
      <div className="rounded-2xl border border-portal-blue/30 bg-portal-card/80 p-6 backdrop-blur-sm">
        <h2 className="mb-4 text-lg font-semibold text-portal-blue">
          Búsqueda en tiempo real (CSR)
        </h2>
        <div className="space-y-4">
          <SearchBar value={name} onChange={setName} />
          <Filters
            status={status}
            gender={gender}
            type={type}
            onStatusChange={setStatus}
            onGenderChange={setGender}
            onTypeChange={setType}
          />
        </div>
      </div>
      {error && (
        <p className="rounded-lg bg-red-500/20 px-4 py-3 text-center text-red-300">
          {error}
        </p>
      )}
    </section>
  );
}
