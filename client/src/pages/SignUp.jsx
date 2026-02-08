import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiFetch from "../api";

export default function SignUp({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await apiFetch("/auth/signup", { method: "POST", body: { email, password } });
      // backend returns a simple message; auto-signin
      const signin = await apiFetch("/auth/signin", { method: "POST", body: { email, password } });
      if (signin.token) {
        setToken(signin.token);
        navigate("/");
      } else {
        setError('Sign up succeeded but sign-in failed');
      }
    } catch (err) {
      setError('Network error');
    }
  }

  return (
    <div>
      <h2>Sign Up</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <input value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        <button type="submit">Sign Up</button>
      </form>
    </div>
  );
}
