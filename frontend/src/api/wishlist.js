const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options);
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function getWishlist({ token }) {
  return request('/api/wishlist/', { headers: { Authorization: `Bearer ${token}` } });
}

export async function addWishlist({ token, product_id }) {
  return request(`/api/wishlist/items/${product_id}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  });
}

export async function removeWishlist({ token, product_id }) {
  return request(`/api/wishlist/items/${product_id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
}
