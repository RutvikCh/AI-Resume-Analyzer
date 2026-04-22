// =======================================
// FILE: client/src/pages/Profile.jsx
// =======================================

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import useAuth from "../hooks/useAuth";

const Profile = () => {
  const { user } = useAuth();

  return (
    <>
      <Navbar />

      <div className="container" style={{ marginTop: "40px" }}>
        <h2>My Profile</h2>

        <div
          style={{
            background: "white",
            padding: "20px",
            marginTop: "20px",
            borderRadius: "8px"
          }}
        >
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Profile;