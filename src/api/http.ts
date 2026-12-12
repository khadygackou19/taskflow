import { clearSession, loadSession } from './session';

const BASE_URL = import.meta.env.VITE_API_URL;

// Événement émis quand l'API répond 401 (token absent, invalide ou expiré)
export const UNAUTHORIZED_EVENT = 'taskflow:unauthorized';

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

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export async function http<T>(
  path: string,
  { method = 'GET', body, signal }: RequestOptions = {},
): Promise<T> {
  // Le token est lu à chaque requête : toujours à jour, même juste après un F5
  const token = loadSession()?.accessToken;
  const headers: Record<string, string> = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token !== undefined) headers.Authorization = `Bearer ${token}`;

  let response: Response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal,
    });
  } catch (error) {
   
    if (isAbortError(error)) throw error;
   
    throw new HttpError(0, 'Serveur injoignable');
  }

  if (response.status === 401) {
   
    clearSession();
    window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
  }

  if (!response.ok) {
    throw new HttpError(response.status, `Erreur HTTP ${response.status}`);
  }
  return (await response.json()) as T;
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof HttpError) {
    if (error.status === 0) return 'Impossible de joindre le serveur. Vérifiez que json-server est lancé.';
    if (error.status === 401) return 'Session expirée. Veuillez vous reconnecter.';
    if (error.status === 403) return 'Action refusée : vous n’avez pas les droits nécessaires.';
    if (error.status === 404) return 'Ressource introuvable.';
    if (error.status >= 500) return 'Erreur du serveur. Réessayez plus tard.';
    return `Requête refusée (code ${error.status}).`;
  }
  return 'Une erreur inattendue est survenue.';
}