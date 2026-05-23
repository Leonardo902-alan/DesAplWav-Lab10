"use client";

interface FiltersProps {
  status: string;
  gender: string;
  type: string;
  onStatusChange: (value: string) => void;
  onGenderChange: (value: string) => void;
  onTypeChange: (value: string) => void;
}

const selectClass =
  "w-full rounded-lg border border-gray-600 bg-portal-card px-3 py-2.5 text-sm text-white transition-colors focus:border-portal-blue focus:outline-none focus:ring-2 focus:ring-portal-blue/30";

export default function Filters({
  status,
  gender,
  type,
  onStatusChange,
  onGenderChange,
  onTypeChange,
}: FiltersProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div>
        <label htmlFor="filter-status" className="mb-1 block text-xs text-gray-400">
          Estado
        </label>
        <select
          id="filter-status"
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className={selectClass}
        >
          <option value="all">Todos</option>
          <option value="alive">Vivo</option>
          <option value="dead">Muerto</option>
          <option value="unknown">Desconocido</option>
        </select>
      </div>
      <div>
        <label htmlFor="filter-gender" className="mb-1 block text-xs text-gray-400">
          Género
        </label>
        <select
          id="filter-gender"
          value={gender}
          onChange={(e) => onGenderChange(e.target.value)}
          className={selectClass}
        >
          <option value="all">Todos</option>
          <option value="female">Femenino</option>
          <option value="male">Masculino</option>
          <option value="genderless">Sin género</option>
          <option value="unknown">Desconocido</option>
        </select>
      </div>
      <div>
        <label htmlFor="filter-type" className="mb-1 block text-xs text-gray-400">
          Tipo
        </label>
        <input
          id="filter-type"
          type="text"
          value={type}
          onChange={(e) => onTypeChange(e.target.value)}
          placeholder="Ej: Humanoid"
          className={selectClass}
        />
      </div>
    </div>
  );
}
