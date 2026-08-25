const API_BASE = '/api/panel';

function authHeaders() {
  const token = localStorage.getItem('panelToken');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(auth ? authHeaders() : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export const panelApi = {
  createTeam: (payload) => request('/teams', { method: 'POST', body: payload }),
  login: (payload) => request('/login', { method: 'POST', body: payload }),
  checkTeam: (slug) => request(`/apply?slug=${encodeURIComponent(slug)}`),
  apply: (payload) => request('/apply', { method: 'POST', body: payload }),
  roster: (slug) => request(`/roster?slug=${encodeURIComponent(slug)}`),
  submitReport: (payload) => request('/reports', { method: 'POST', body: payload }),
  listApplications: () => request('/applications', { auth: true }),
  updateApplication: (id, status) =>
    request('/applications', { method: 'PATCH', body: { id, status }, auth: true }),
  listMembers: () => request('/members', { auth: true }),
  updateMember: (payload) => request('/members', { method: 'PATCH', body: payload, auth: true }),
  listTasks: () => request('/tasks', { auth: true }),
  createTask: (payload) => request('/tasks', { method: 'POST', body: payload, auth: true }),
  updateTask: (payload) => request('/tasks', { method: 'PATCH', body: payload, auth: true }),
  listReports: () => request('/reports', { auth: true }),
};

export function saveSession(team, token) {
  localStorage.setItem('panelToken', token);
  localStorage.setItem('panelTeam', JSON.stringify(team));
}

export function loadSession() {
  const token = localStorage.getItem('panelToken');
  const teamRaw = localStorage.getItem('panelTeam');
  if (!token || !teamRaw) return null;
  try {
    return { token, team: JSON.parse(teamRaw) };
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem('panelToken');
  localStorage.removeItem('panelTeam');
}
