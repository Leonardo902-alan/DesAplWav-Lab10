import Link from "next/link";

/** Página 404 global personalizada */
export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-8xl font-bold bg-gradient-to-r from-portal-green to-portal-blue bg-clip-text text-transparent">
        404
      </h1>
      <p className="mt-4 text-2xl text-gray-300">Página no encontrada</p>
      <p className="mt-2 text-gray-500">
        Parece que te perdiste en otra dimensión.
      </p>
      <Link
        href="/characters"
        className="mt-8 rounded-lg bg-gradient-to-r from-portal-green to-portal-blue px-8 py-3 font-semibold text-portal-dark transition hover:opacity-90"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
