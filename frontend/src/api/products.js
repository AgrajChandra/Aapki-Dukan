const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options);
  if (!res.ok) {
    let msg;
    try { msg = await res.text(); } catch { msg = `HTTP ${res.status}`; }
    throw new Error(msg || `HTTP ${res.status}`);
  }
  return res.json();
}

export async function fetchProducts() {
  return request('/api/products');
}

export async function fetchProduct(productId) {
  return request(`/api/products/${productId}`);
}

export async function createProduct({ token, product }) {
  return request('/api/admin/products', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(product),
  });
}

export async function updateProductApi({ token, productId, updates }) {
  return request(`/api/admin/products/${productId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(updates),
  });
}

export async function deleteProductApi({ token, productId }) {
  return request(`/api/admin/products/${productId}`, {
    method: 'DELETE',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
}
