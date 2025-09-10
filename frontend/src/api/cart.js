const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getCart({ token }) {
  return request('/api/cart/', { headers: { Authorization: `Bearer ${token}` } });
}

export async function addCartItem({ token, product_id, quantity }) {
  return request('/api/cart/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ product_id, quantity })
  });
}

export async function updateCartItem({ token, product_id, quantity }) {
  return request(`/api/cart/items/${product_id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ product_id, quantity })
  });
}

export async function removeCartItem({ token, product_id }) {
  return request(`/api/cart/items/${product_id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` }
  });
}
