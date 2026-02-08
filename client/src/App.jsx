import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import AddTopic from "./pages/AddTopic";
import TopicDetails from "./pages/TopicDetails";
import Stats from "./pages/Stats";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  function handleSignOut() {
    setToken(null);
    navigate("/signin");
  }

  return (
    <div style={{ padding: "20px" }}>
      <nav style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/add">Add Topic</Link>
        <Link to="/stats">Stats</Link>
        {!token ? (
          <>
            <Link to="/signin">Sign In</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        ) : (
          <button onClick={handleSignOut}>Sign Out</button>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Home token={token} />} />
        <Route path="/add" element={<AddTopic token={token} />} />
        <Route path="/topic/:id" element={<TopicDetails token={token} />} />
        <Route path="/stats" element={<Stats token={token} />} />
        <Route path="/signin" element={<SignIn setToken={setToken} />} />
        <Route path="/signup" element={<SignUp setToken={setToken} />} />
      </Routes>
    </div>
  );
}
