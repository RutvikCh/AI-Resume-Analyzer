// =======================================
// FILE: client/src/pages/UploadResume.jsx
// =======================================

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { uploadResume } from "../services/resumeService";

const UploadResume = () => {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) return;

    try {
      const data = await uploadResume(file);
      setMsg(data.message);
    } catch (error) {
      setMsg("Upload failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="container" style={{ marginTop: "40px" }}>
        <h2>Upload Resume (PDF)</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button type="submit">Upload</button>
        </form>

        {msg && <p style={{ marginTop: "15px" }}>{msg}</p>}
      </div>

      <Footer />
    </>
  );
};

export default UploadResume;