import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiFetch from "../api";

export default function SignIn({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await apiFetch("/auth/signin", { method: "POST", body: { email, password } });
      if (res.token) {
        setToken(res.token);
        navigate("/");
      } else {
        setError(typeof res === 'string' ? res : 'Sign in failed');
      }
    } catch (err) {
      setError('Network error');
    }
  }

  return (
    <div>
      <h2>Sign In</h2>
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
        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}
