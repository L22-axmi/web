// src/auth.js

export const getCurrentUser = () => {
  const user = localStorage.getItem("user");
  return user || "guest"; // fallback if no user is logged in
};
