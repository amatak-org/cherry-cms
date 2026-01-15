export const storage = {
  set: (key, value) => {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  },

  get: (key, fallback = null) => {
    try {
      const serialized = localStorage.getItem(key);
      if (serialized === null) return fallback;
      return JSON.parse(serialized);
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return fallback;
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  },

  clear: () => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error('Error clearing localStorage:', error);
    }
  }
};

export const session = {
  set: (key, value) => {
    try {
      const serialized = JSON.stringify(value);
      sessionStorage.setItem(key, serialized);
    } catch (error) {
      console.error('Error saving to sessionStorage:', error);
    }
  },

  get: (key, fallback = null) => {
    try {
      const serialized = sessionStorage.getItem(key);
      if (serialized === null) return fallback;
      return JSON.parse(serialized);
    } catch (error) {
      console.error('Error reading from sessionStorage:', error);
      return fallback;
    }
  },

  remove: (key) => {
    try {
      sessionStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from sessionStorage:', error);
    }
  },

  clear: () => {
    try {
      sessionStorage.clear();
    } catch (error) {
      console.error('Error clearing sessionStorage:', error);
    }
  }
};