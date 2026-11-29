const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://192.168.1.6:5000/api';

const getHeaders = (token) => ({
  'Content-Type': 'application/json',
  ...(token && { Authorization: `Bearer ${token}` }),
});

const handleResponse = async (response) => {
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('The server returned an invalid response.');
  }

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
};

export const api = {
  // Auth
  login: async (email, password) => {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
    });
    return handleResponse(response);
  },

  register: async (userData) => {
    const response = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        ...userData,
        name: userData.name.trim(),
        email: userData.email.trim().toLowerCase(),
        phone: userData.phone.replace(/\D/g, ''),
        location: userData.location.trim(),
        farm_name: userData.farm_name?.trim() || undefined,
      }),
    });
    return handleResponse(response);
  },

  // Products
  getProducts: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${BASE_URL}/products?${queryString}`, {
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  getProduct: async (id) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  createProduct: async (productData, token) => {
    const response = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(productData),
    });
    return handleResponse(response);
  },

  updateProduct: async (id, productData, token) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify(productData),
    });
    return handleResponse(response);
  },

  deleteProduct: async (id, token) => {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getHeaders(token),
    });
    return handleResponse(response);
  },

  getFarmerProducts: async (token) => {
    const response = await fetch(`${BASE_URL}/products/farmer/my-products`, {
      headers: getHeaders(token),
    });
    return handleResponse(response);
  },

  // Orders
  createOrder: async (orderData, token) => {
    const response = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(orderData),
    });
    return handleResponse(response);
  },

  getMyOrders: async (token) => {
    const response = await fetch(`${BASE_URL}/orders/my-orders`, {
      headers: getHeaders(token),
    });
    return handleResponse(response);
  },

  getOrder: async (id, token) => {
    const response = await fetch(`${BASE_URL}/orders/${id}`, {
      headers: getHeaders(token),
    });
    return handleResponse(response);
  },

  getFarmerOrders: async (token) => {
    const response = await fetch(`${BASE_URL}/orders/farmer/orders`, {
      headers: getHeaders(token),
    });
    return handleResponse(response);
  },

  updateOrderStatus: async (id, status, token) => {
    const response = await fetch(`${BASE_URL}/orders/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify({ status }),
    });
    return handleResponse(response);
  },

  getAllOrders: async (token) => {
    const response = await fetch(`${BASE_URL}/orders/admin/all-orders`, {
      headers: getHeaders(token),
    });
    return handleResponse(response);
  },

  // Users
  getProfile: async (token) => {
    const response = await fetch(`${BASE_URL}/users/profile`, {
      headers: getHeaders(token),
    });
    return handleResponse(response);
  },

  updateProfile: async (profileData, token) => {
    const response = await fetch(`${BASE_URL}/users/profile`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify(profileData),
    });
    return handleResponse(response);
  },

  getAllUsers: async (token) => {
    const response = await fetch(`${BASE_URL}/users/all`, {
      headers: getHeaders(token),
    });
    return handleResponse(response);
  },

  getFarmers: async () => {
    const response = await fetch(`${BASE_URL}/users/farmers`, {
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  // Categories
  getCategories: async () => {
    const response = await fetch(`${BASE_URL}/categories`, {
      headers: getHeaders(),
    });
    return handleResponse(response);
  },

  createCategory: async (categoryData, token) => {
    const response = await fetch(`${BASE_URL}/categories`, {
      method: 'POST',
      headers: getHeaders(token),
      body: JSON.stringify(categoryData),
    });
    return handleResponse(response);
  },

  updateCategory: async (id, categoryData, token) => {
    const response = await fetch(`${BASE_URL}/categories/${id}`, {
      method: 'PUT',
      headers: getHeaders(token),
      body: JSON.stringify(categoryData),
    });
    return handleResponse(response);
  },

  deleteCategory: async (id, token) => {
    const response = await fetch(`${BASE_URL}/categories/${id}`, {
      method: 'DELETE',
      headers: getHeaders(token),
    });
    return handleResponse(response);
  },
};

export default api;
