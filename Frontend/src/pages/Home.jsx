// =======================================
// FILE: client/src/pages/Home.jsx
// =======================================

import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      <div
        className="container"
        style={{
          textAlign: "center",
          marginTop: "80px"
        }}
      >
        <h1>AI Resume Analyzer</h1>
        <p style={{ marginTop: "15px", fontSize: "18px" }}>
          Upload your resume and get ATS score, keyword gaps, and AI suggestions.
        </p>

        <div style={{ marginTop: "30px" }}>
          <Link to="/register">
            <button style={{ width: "200px" }}>Get Started</button>
          </Link>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;