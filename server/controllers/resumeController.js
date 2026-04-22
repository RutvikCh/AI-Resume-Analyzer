const Resume = require("../models/Resume");
const fs = require("fs");
const pdfParse = require("pdf-parse");

const uploadResume = async (req, res) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);
    console.log("USER:", req.user);

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const filePath = req.file.path;

    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(dataBuffer);

    const resume = await Resume.create({
      userId: req.user._id,
      fileName: req.file.filename,
      filePath,
      extractedText: pdfData.text
    });

    res.status(201).json({
      message: "Resume uploaded",
      resume
    });

  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// GET MY RESUMES
const getMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({
      userId: req.user._id
    }).sort({ createdAt: -1 });

    res.json(resumes);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  uploadResume,
  getMyResumes
};