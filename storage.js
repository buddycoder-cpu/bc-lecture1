// Favorites are stored as array of objects: { id, url, nick }
// id will be timestamp-based for simplicity

const KEY = "dog_favorites_v1";

export const getFavorites = () => JSON.parse(localStorage.getItem(KEY) || "[]");

const saveAll = (arr) => localStorage.setItem(KEY, JSON.stringify(arr));

export const addFavorite = (url, nick = "") => {
  const favorites = getFavorites();
  const item = { id: Date.now().toString(), url, nick };
  const updated = [...favorites, item];
  saveAll(updated);
  return item;
};

export const updateFavorite = (id, fields = {}) => {
  const favorites = getFavorites();
  const updated = favorites.map(f => f.id === id ? { ...f, ...fields } : f);
  saveAll(updated);
  return updated.find(f => f.id === id);
};

export const deleteFavorite = (id) => {
  const favorites = getFavorites();
  const updated = favorites.filter(f => f.id !== id);
  saveAll(updated);
  return updated;
};
