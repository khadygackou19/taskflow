const BASE_URL = import.meta.env.VITE_API_URL;

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
}

export async function http<T>(
  path: string,
  { method = 'GET', body, signal }: RequestOptions = {},
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (error) {
    // requête annulée volontairement : on relance l'erreur telle quelle
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    // serveur arrêté ou réseau coupé
    throw new HttpError(0, 'Serveur injoignable');
  }

  if (!response.ok) {
    throw new HttpError(response.status, `Erreur HTTP ${response.status}`);
  }
  return (await response.json()) as T;
}

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof HttpError) {
    if (error.status === 0) return 'Impossible de joindre le serveur. Vérifiez que json-server est lancé.';
    if (error.status === 404) return 'Ressource introuvable.';
    if (error.status >= 500) return 'Erreur du serveur. Réessayez plus tard.';
    return `Requête refusée (code ${error.status}).`;
  }
  return 'Une erreur inattendue est survenue.';
}