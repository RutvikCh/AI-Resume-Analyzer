// =======================================
// FILE: client/src/components/ATSScore.jsx
// =======================================

const ATSScore = ({ score }) => {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        textAlign: "center",
        marginBottom: "20px"
      }}
    >
      <h2>ATS Score</h2>

      <div
        style={{
          fontSize: "40px",
          fontWeight: "bold",
          marginTop: "10px",
          color: "#2563eb"
        }}
      >
        {score}%
      </div>
    </div>
  );
};

export default ATSScore;