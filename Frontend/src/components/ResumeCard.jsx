// =======================================
// FILE: client/src/components/ResumeCard.jsx
// =======================================

import { Link } from "react-router-dom";

const ResumeCard = ({ resume }) => {
  return (
    <div
      style={{
        background: "white",
        padding: "18px",
        borderRadius: "10px",
        marginBottom: "15px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
      }}
    >
      <h3>{resume.fileName}</h3>

      <p>
        Uploaded:{" "}
        {new Date(resume.createdAt).toLocaleDateString()}
      </p>

      <p>
        ATS Score: {resume.atsScore || 0}%
      </p>

      <Link to="/analyze">
        <button
          style={{
            marginTop: "12px",
            width: "180px"
          }}
        >
          Analyze Resume
        </button>
      </Link>
    </div>
  );
};

export default ResumeCard;