export default function CharacterDetailLoading() {
  return (
    <div className="mx-auto max-w-6xl animate-pulse">
      <div className="grid grid-cols-1 gap-8 rounded-2xl bg-portal-card lg:grid-cols-2">
        <div className="aspect-square bg-gray-700 lg:min-h-[480px]" />
        <div className="space-y-4 p-6 lg:p-10">
          <div className="h-4 w-24 rounded bg-gray-700" />
          <div className="h-10 w-3/4 rounded bg-gray-700" />
          <div className="h-8 w-20 rounded-full bg-gray-700" />
          <div className="mt-8 grid grid-cols-2 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-16 rounded-lg bg-gray-700" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
