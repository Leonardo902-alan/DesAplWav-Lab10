/** Referencia a origen o ubicación en la API */
export interface Origin {
  name: string;
  url: string;
}

/** Ubicación actual del personaje */
export interface Location {
  name: string;
  url: string;
}

/** Episodio (estructura al consultar /api/episode/{id}) */
export interface Episode {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[];
  url: string;
  created: string;
}

/** Personaje de Rick and Morty */
export interface Character {
  id: number;
  name: string;
  status: "Alive" | "Dead" | "unknown";
  species: string;
  type: string;
  gender: "Female" | "Male" | "Genderless" | "unknown";
  origin: Origin;
  location: Location;
  image: string;
  episode: string[];
  url: string;
  created: string;
}

/** Metadatos de paginación de la API */
export interface APIInfo {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

/** Respuesta paginada de personajes */
export interface APIResponse {
  info: APIInfo;
  results: Character[];
}
