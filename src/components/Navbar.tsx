import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-portal-green/30 bg-portal-dark/90 backdrop-blur-md">
      <nav className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link
          href="/characters"
          className="text-xl font-bold bg-gradient-to-r from-portal-green to-portal-blue bg-clip-text text-transparent transition-opacity hover:opacity-80"
        >
          Rick & Morty
        </Link>
        <div className="flex gap-6">
          <Link
            href="/characters"
            className="text-sm font-medium text-gray-300 transition-colors hover:text-portal-green"
          >
            Personajes
          </Link>
        </div>
      </nav>
    </header>
  );
}
