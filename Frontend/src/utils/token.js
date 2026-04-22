// =======================================
// FILE: client/src/utils/token.js
// =======================================

export const getToken = () => {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return user?.token || null;
};

export const removeToken = () => {
  localStorage.removeItem("user");
};