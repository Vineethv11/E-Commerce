/**
 * Get logged-in user from localStorage
 * @returns user object or null
 */
export const getUser = () => {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch (err) {
    return null;
  }
};

/**
 * Get JWT token
 * @returns token string or null
 */
export const getToken = () => {
  return localStorage.getItem("token");
};

/**
 * Check if user is logged in
 * @returns boolean
 */
export const isLoggedIn = () => {
  return !!getToken();
};

/**
 * Check if logged-in user is admin
 * @returns boolean
 */
export const isAdmin = () => {
  const user = getUser();
  return user?.role === "admin";
};

/**
 * Logout user
 * Clears all auth data
 */
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
