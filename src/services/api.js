import API_BASE_URL from "../apiConfig";

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      message = body.error || body.message || message;
    } catch {
      // Keep the status-based message when the response has no JSON body.
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const api = {
  getProducts: () => apiRequest("/products"),
  getProduct: (id) => apiRequest(`/products/${encodeURIComponent(id)}`),
  createProduct: (product) => apiRequest("/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  }),
  updateProduct: (id, product) => apiRequest(`/products/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  }),
  deleteProduct: (id) => apiRequest(`/products/${encodeURIComponent(id)}`, { method: "DELETE" }),
  getUsers: () => apiRequest("/users"),
  getUser: (id) => apiRequest(`/users/${encodeURIComponent(id)}`),
  createUser: (user) => apiRequest("/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  }),
  updateUser: (id, user) => apiRequest(`/users/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  }),
  deleteUser: (id) => apiRequest(`/users/${encodeURIComponent(id)}`, { method: "DELETE" }),
};