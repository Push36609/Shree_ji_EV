export const ADMIN_PASSWORD = 'Ambuj@2006';

export const STORAGE_KEYS = {
  scooters: 'sj_admin_scooters',
  gallery: 'sj_admin_gallery',
  reviews: 'sj_reviews',
  bookings: 'sj_bookings',
};

export const readStorage = (key, fallback = []) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const writeStorage = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const fileToDataUrl = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result);
  reader.onerror = reject;
  reader.readAsDataURL(file);
});

export const makeId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;

