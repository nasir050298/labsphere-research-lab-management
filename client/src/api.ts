const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export async function apiRequest(path: string, options: RequestInit = {}) {
  const token = localStorage.getItem('labsphere_token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> || {})
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || 'Request failed');
  }
  return res.json();
}

export const api = {
  login: (email: string, password: string) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  dashboard: () => apiRequest('/dashboard'),
  researchers: () => apiRequest('/researchers'),
  projects: () => apiRequest('/projects'),
  publications: () => apiRequest('/publications'),
  grants: () => apiRequest('/grants'),
  equipment: () => apiRequest('/equipment'),
  experiments: () => apiRequest('/experiments'),
  inventory: () => apiRequest('/inventory'),
  tasks: () => apiRequest('/tasks'),
  assistant: (message: string) => apiRequest('/assistant', { method: 'POST', body: JSON.stringify({ message }) })
};
