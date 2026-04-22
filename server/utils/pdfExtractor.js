// =====================================
// FILE: server/utils/pdfExtractor.js
// =====================================

const fs = require("fs");
const pdfParse = require("pdf-parse");

const extractPdfText = async (filePath) => {
  try {
    const buffer = fs.readFileSync(filePath);

    const data = await pdfParse(buffer);

    return data.text;
  } catch (error) {
    throw new Error("PDF text extraction failed");
  }
};

module.exports = extractPdfText;