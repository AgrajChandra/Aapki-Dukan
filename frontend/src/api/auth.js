const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options);
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(txt || `HTTP ${res.status}`);
  }
  return res.json();
}

export async function registerUser({ email, full_name, password, confirm_password }) {
  return request('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, full_name, password, confirm_password })
  });
}

export async function loginCustomer({ email, password }) {
  const body = new URLSearchParams();
  body.append('username', email);
  body.append('password', password);
  return request('/api/auth/login/customer', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body
  });
}

export async function loginAdmin({ email, password }) {
  const body = new URLSearchParams();
  body.append('username', email);
  body.append('password', password);
  return request('/api/auth/login/admin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body
  });
}

export async function me({ token }) {
  return request('/api/auth/users/me', {
    headers: { Authorization: `Bearer ${token}` }
  });
}
