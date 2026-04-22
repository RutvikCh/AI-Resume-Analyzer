// =======================================
// FILE: client/src/utils/formatDate.js
// =======================================

const formatDate = (date) => {
  return new Date(date).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }
  );
};

export default formatDate;