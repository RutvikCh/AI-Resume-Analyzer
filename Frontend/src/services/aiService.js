// =======================================
// FILE: client/src/services/aiService.js
// =======================================

import api from "./api";

export const analyzeResume = async (data) => {
  const response = await api.post(
    "/ai/analyze",
    data
  );

  return response.data;
};