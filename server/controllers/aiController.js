// =====================================
// FILE: server/controllers/aiController.js
// =====================================

const Resume = require("../models/Resume");
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const analyzeResume = async (req, res) => {
  try {
    const { resumeId, jobDescription } = req.body;

    const resume = await Resume.findById(resumeId);

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash"
    });

    const prompt = `
You are ATS Resume Analyzer.

Resume:
${resume.extractedText}

Job Description:
${jobDescription}

Give response in JSON format:
{
  "atsScore": 85,
  "missingKeywords": ["React","Node.js"],
  "suggestions": ["Add project metrics","Improve summary"]
}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response.text();

    res.json(JSON.parse(response));

  } catch (error) {
    res.status(500).json({
      message: "AI Analysis Failed",
      error: error.message
    });
  }
};

module.exports = { analyzeResume };