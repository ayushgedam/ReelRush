export const API_KEY = import.meta.env.VITE_API_KEY;

export const value_converter = (value) => {
  if (typeof value !== 'number') {
    value = parseInt(value);
  }

  if (value >= 1_000_000) {
    return Math.floor(value / 1_000_000) + 'M';
  } else if (value >= 1_000) {
    return Math.floor(value / 1_000) + 'K';
  } else {
    return value.toString();
  }
};
