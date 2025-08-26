const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const api = {
  baseURL: API_BASE_URL,

  async fetchWrapper(endpoint: string, options?: RequestInit) {
    try {
      const url = `${API_BASE_URL}${endpoint}`;

      const { headers, ...rest } = options || {};
      const response = await fetch(url, {
        ...rest,
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    } catch (error) {
      console.error('Error fetching data:', error);
      throw error;
    }
  },
};
