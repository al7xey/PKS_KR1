// Helper for GET requests
export const getJSON = async (path: string) => {
  const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8080';
  try {
    const response = await fetch(`${baseURL}${path}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('priuti_token') || ''}`,
      },
    });
    return response;
  } catch (error) {
    console.error(`GET ${path} failed:`, error);
    throw error;
  }
};
