// =======================================
// FILE: client/src/pages/NotFound.jsx
// =======================================

import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div
      className="container"
      style={{
        textAlign: "center",
        marginTop: "100px"
      }}
    >
      <h1>404</h1>
      <h2>Page Not Found</h2>

      <Link to="/">
        <button
          style={{
            marginTop: "20px",
            width: "220px"
          }}
        >
          Back To Home
        </button>
      </Link>
    </div>
  );
};

export default NotFound;