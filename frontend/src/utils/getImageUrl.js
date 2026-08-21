const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5004/api";
const SERVER_URL = API_URL.replace(/\/api\/?$/, "");

export const getImageUrl = (path) => {
  if (!path) return "https://placehold.co/400x400?text=No+Image";
  if (path.startsWith("http")) return path;
  return `${SERVER_URL}${path}`;
};
