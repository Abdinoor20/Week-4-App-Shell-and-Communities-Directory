import type { Community } from '../types/community';

const API_BASE_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');
const ACCESS_TOKEN_KEY = 'umoja_access_token';

function authHeaders(): HeadersInit {
  const token = window.localStorage.getItem(ACCESS_TOKEN_KEY);
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    headers: { Accept: 'application/json', ...authHeaders() },
    credentials: 'include',
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('Please sign in to view communities.');
    }
    if (response.status === 404) {
      throw new Error('Community not found.');
    }
    throw new Error(`Request failed (${response.status}). Please try again.`);
  }

  return response.json() as Promise<T>;
}

export async function getCommunities(search = ''): Promise<Community[]> {
  const query = search.trim()
    ? `?search=${encodeURIComponent(search.trim())}`
    : '';
  const result = await request<Community[] | { items: Community[] }>(
    `/communities${query}`,
  );
  return Array.isArray(result) ? result : result.items;
}

export function getCommunity(id: string): Promise<Community> {
  return request<Community>(`/communities/${encodeURIComponent(id)}`);
}
