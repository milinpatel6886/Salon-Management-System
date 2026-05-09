import Service from './lib/service';

// User service
export const userService = {
  /**
   * Get all users
   * @param {object} filters - Filter parameters
   * @returns {Promise<array>} List of users
   */
  getUsers: async (filters = {}) => {
    return Service.get('/api/users', filters);
  },

  /**
   * Get user by ID
   * @param {string} id - User ID
   * @returns {Promise<object>} User data
   */
  getUserById: async (id) => {
    return Service.get(`/api/users/${id}`);
  },

  /**
   * Create new user
   * @param {object} userData - User data
   * @returns {Promise<object>} Created user
   */
  createUser: async (userData) => {
    return Service.post('/api/users', userData);
  },

  /**
   * Update user
   * @param {string} id - User ID
   * @param {object} userData - Updated user data
   * @returns {Promise<object>} Updated user
   */
  updateUser: async (id, userData) => {
    return Service.put(`/api/users/${id}`, userData);
  },

  /**
   * Delete user
   * @param {string} id - User ID
   * @returns {Promise<void>}
   */
  deleteUser: async (id) => {
    return Service.remove(`/api/users/${id}`);
  },

  /**
   * Search users
   * @param {string} query - Search query
   * @returns {Promise<array>} Search results
   */
  searchUsers: async (query) => {
    return Service.get('/api/users/search', { q: query });
  },
};

export default userService;
