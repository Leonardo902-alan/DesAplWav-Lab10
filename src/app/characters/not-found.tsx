import Link from "next/link";

export default function CharactersNotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h2 className="text-6xl font-bold text-portal-green">404</h2>
      <p className="mt-4 text-xl text-gray-300">Sección no encontrada</p>
      <Link
        href="/characters"
        className="mt-6 rounded-lg bg-portal-blue px-6 py-3 font-medium text-portal-dark transition hover:opacity-90"
      >
        Ir a personajes
      </Link>
    </div>
  );
}
