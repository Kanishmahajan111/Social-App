// saari API calls ek hi jagah, taaki components saaf rahein
const BASE = import.meta.env.VITE_API_URL || 'https://social-app-gzu9.onrender.com/api';

async function request(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

export const signup = (body) => request('/auth/signup', { method: 'POST', body });
export const login = (body) => request('/auth/login', { method: 'POST', body });

export const getPosts = (page) => request(`/posts?page=${page}&limit=5`);
export const createPost = (body, token) => request('/posts', { method: 'POST', body, token });
export const toggleLike = (id, token) => request(`/posts/${id}/like`, { method: 'PUT', token });
export const addComment = (id, text, token) =>
  request(`/posts/${id}/comment`, { method: 'POST', body: { text }, token });
