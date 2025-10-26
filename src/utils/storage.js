export const STORAGE_KEY = 'quicknote_notes';
export const THEME_KEY = 'quicknote_theme';

export const loadNotes = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
};

export const saveNotes = (notes) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
};

export const loadTheme = () => {
  return localStorage.getItem(THEME_KEY) || 'light';
};

export const saveTheme = (theme) => {
  localStorage.setItem(THEME_KEY, theme);
};