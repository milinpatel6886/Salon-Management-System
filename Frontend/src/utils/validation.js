/**
 * Validation utility functions
 */

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean}
 */
export const isValidPhone = (phone) => {
  const phoneRegex = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} Validation result with score and messages
 */
export const validatePassword = (password) => {
  const result = {
    isValid: false,
    score: 0,
    messages: [],
  };

  if (password.length < 6) {
    result.messages.push('Password must be at least 6 characters');
  } else {
    result.score += 1;
  }

  if (!/[A-Z]/.test(password)) {
    result.messages.push('Password must contain uppercase letter');
  } else {
    result.score += 1;
  }

  if (!/[a-z]/.test(password)) {
    result.messages.push('Password must contain lowercase letter');
  } else {
    result.score += 1;
  }

  if (!/[0-9]/.test(password)) {
    result.messages.push('Password must contain number');
  } else {
    result.score += 1;
  }

  result.isValid = result.messages.length === 0;
  return result;
};

/**
 * Validate required field
 * @param {any} value - Value to check
 * @returns {boolean}
 */
export const isRequired = (value) => {
  return value !== null && value !== undefined && value !== '';
};

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean}
 */
export const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

/**
 * Validate number range
 * @param {number} value - Value to check
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {boolean}
 */
export const isInRange = (value, min, max) => {
  return value >= min && value <= max;
};
