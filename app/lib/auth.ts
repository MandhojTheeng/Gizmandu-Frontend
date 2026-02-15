export const saveToken = (token: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', token);
  }
};

export const getToken = () =>
  typeof window !== 'undefined' ? localStorage.getItem('token') : null;

export const logout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    // Optional: Force a reload to clear any cached user data in memory
    window.location.href = '/login';
  }
};