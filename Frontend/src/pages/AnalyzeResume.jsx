// =======================================
// FILE: client/src/pages/AnalyzeResume.jsx
// =======================================

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { analyzeResume } from "../services/aiService";

const AnalyzeResume = () => {
  const [resumeId, setResumeId] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await analyzeResume({
        resumeId,
        jobDescription
      });

      setResult(data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container" style={{ marginTop: "40px" }}>
        <h2>Analyze Resume</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Resume ID"
            value={resumeId}
            onChange={(e) => setResumeId(e.target.value)}
            required
          />

          <textarea
            rows="8"
            placeholder="Paste Job Description"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            required
          />

          <button type="submit">Analyze</button>
        </form>

        {result && (
          <div
            style={{
              marginTop: "30px",
              background: "white",
              padding: "20px",
              borderRadius: "8px"
            }}
          >
            <h3>ATS Score: {result.atsScore}%</h3>

            <h4>Missing Keywords:</h4>
            <ul>
              {result.missingKeywords?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <h4>Suggestions:</h4>
            <ul>
              {result.suggestions?.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default AnalyzeResume;