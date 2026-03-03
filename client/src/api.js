const API_ROOT = '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_ROOT}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const body = await response.json();

  if (!response.ok) {
    throw new Error(body.message || 'Request failed');
  }

  return body;
}

export function getGames() {
  return request('/games');
}

export function addGame(payload) {
  return request('/games', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function removeGame(id) {
  return request(`/games/${id}`, {
    method: 'DELETE',
  });
}

export function editHours(id, hoursPlayed) {
  return request(`/games/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ hoursPlayed }),
  });
}

export function getTrendingGames() {
  return request('/igdb/trending');
}
