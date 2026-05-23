"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function CharacterError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Character detail error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-bold text-red-400">Error al cargar</h2>
      <p className="mt-2 text-gray-400">
        No se pudo obtener la información del personaje.
      </p>
      <div className="mt-6 flex gap-4">
        <button
          onClick={reset}
          className="rounded-lg bg-portal-green px-6 py-2 font-medium text-portal-dark transition hover:opacity-90"
        >
          Reintentar
        </button>
        <Link
          href="/characters"
          className="rounded-lg border border-gray-600 px-6 py-2 transition hover:border-portal-green"
        >
          Listado
        </Link>
      </div>
    </div>
  );
}
