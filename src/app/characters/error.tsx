"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function CharactersError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Characters error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-bold text-red-400">Algo salió mal</h2>
      <p className="mt-2 max-w-md text-gray-400">
        No se pudo cargar el listado de personajes.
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
          Volver
        </Link>
      </div>
    </div>
  );
}
