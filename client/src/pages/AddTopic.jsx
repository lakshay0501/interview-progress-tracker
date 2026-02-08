import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiFetch from "../api";

export default function AddTopic({ token }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!token) return setError('Sign in first');
    try {
      const res = await apiFetch('/projects', { method: 'POST', body: { title }, token });
      if (res._id) {
        navigate('/');
      } else {
        setError('Could not create topic');
      }
    } catch (err) {
      setError('Network error');
    }
  }

  return (
    <div>
      <h2>Add Topic</h2>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <input value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
