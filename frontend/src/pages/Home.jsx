// src/pages/Home.jsx
import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Home = () => {
  const { isLoggedIn } = useContext(AuthContext);

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h2>Welcome to the Home Page</h2>
      <p>This is a public page. Anyone can access it.</p>
      {isLoggedIn ? (
        <p>
          Go to your <Link to="/dashboard">Dashboard</Link>
        </p>
      ) : (
        <p>
          Please <Link to="/login">Login</Link> to access your dashboard.
        </p>
      )}
    </div>
  );
};

export default Home;
