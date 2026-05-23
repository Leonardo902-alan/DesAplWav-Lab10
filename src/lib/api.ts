import type { APIResponse, Character } from "@/types/rickandmorty";

const BASE_URL = "https://rickandmortyapi.com/api";

/** Revalidación ISR: 10 días en segundos */
export const REVALIDATE_SECONDS = 864000;

const fetchOptions = { next: { revalidate: REVALIDATE_SECONDS } };

/** Fetch con reintentos ante rate limit (429) */
async function fetchWithRetry(
  url: string,
  options?: RequestInit,
  retries = 3
): Promise<Response> {
  let lastRes: Response | null = null;

  for (let attempt = 0; attempt < retries; attempt++) {
    lastRes = await fetch(url, options);
    if (lastRes.status !== 429) return lastRes;
    await new Promise((r) => setTimeout(r, 1500 * (attempt + 1)));
  }

  return lastRes!;
}

/** Obtiene lista paginada de personajes (SSG/ISR) */
export async function getCharacters(page = 1): Promise<APIResponse> {
  const res = await fetchWithRetry(
    `${BASE_URL}/character?page=${page}`,
    fetchOptions
  );

  if (!res.ok) {
    throw new Error(`Error al obtener personajes: ${res.status}`);
  }

  return res.json();
}

/** Obtiene un personaje por ID (ISR) */
export async function getCharacterById(id: string): Promise<Character> {
  const res = await fetchWithRetry(
    `${BASE_URL}/character/${id}`,
    fetchOptions
  );

  if (res.status === 404) {
    throw new Error("NOT_FOUND");
  }

  if (!res.ok) {
    throw new Error(`Error al obtener personaje: ${res.status}`);
  }

  return res.json();
}

/** Parámetros de búsqueda en cliente */
export interface SearchParams {
  name?: string;
  status?: string;
  gender?: string;
  type?: string;
}

/** Búsqueda con filtros (CSR) */
export async function searchCharacters(
  params: SearchParams
): Promise<APIResponse> {
  const query = new URLSearchParams();

  if (params.name?.trim()) query.set("name", params.name.trim());
  if (params.status && params.status !== "all")
    query.set("status", params.status);
  if (params.gender && params.gender !== "all")
    query.set("gender", params.gender);
  if (params.type?.trim()) query.set("type", params.type.trim());

  const qs = query.toString();
  const url = qs
    ? `${BASE_URL}/character/?${qs}`
    : `${BASE_URL}/character`;

  const res = await fetch(url);

  if (res.status === 404) {
    return {
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    };
  }

  if (!res.ok) {
    throw new Error(`Error en búsqueda: ${res.status}`);
  }

  return res.json();
}

/** IDs para generateStaticParams — primera página (20 personajes) */
export function getStaticCharacterIds(): { id: string }[] {
  return Array.from({ length: 20 }, (_, i) => ({ id: String(i + 1) }));
}
