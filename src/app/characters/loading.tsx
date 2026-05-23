export default function CharactersLoading() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="mx-auto h-12 w-64 rounded-lg bg-gray-700" />
      <div className="h-32 rounded-2xl bg-portal-card" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-xl bg-portal-card">
            <div className="aspect-square rounded-t-xl bg-gray-700" />
            <div className="space-y-2 p-4">
              <div className="h-5 w-3/4 rounded bg-gray-700" />
              <div className="h-4 w-1/2 rounded bg-gray-700" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
