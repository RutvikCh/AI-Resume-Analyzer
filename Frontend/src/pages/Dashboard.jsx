// =======================================
// FILE: client/src/pages/Dashboard.jsx
// =======================================

import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getMyResumes } from "../services/resumeService";

const Dashboard = () => {
  const [resumes, setResumes] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getMyResumes();
      setResumes(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container" style={{ marginTop: "40px" }}>
        <h2>Dashboard</h2>

        <p style={{ marginTop: "10px" }}>
          Your uploaded resumes:
        </p>

        <div style={{ marginTop: "20px" }}>
          {resumes.length === 0 ? (
            <p>No resumes uploaded yet.</p>
          ) : (
            resumes.map((item) => (
              <div
                key={item._id}
                style={{
                  padding: "15px",
                  background: "white",
                  marginBottom: "10px",
                  borderRadius: "8px"
                }}
              >
                <h4>{item.fileName}</h4>
                <p>
                  Uploaded: {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Dashboard;