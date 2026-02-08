import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiFetch from "../api";

export default function Home({ token }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    apiFetch('/projects', { token })
      .then(res => setProjects(Array.isArray(res) ? res : []))
      .finally(() => setLoading(false));
  }, [token]);

  async function handleDelete(id) {
    await apiFetch(`/projects/${id}`, { method: 'DELETE', token });
    setProjects(prev => prev.filter(p => p._id !== id));
  }

  if (!token) return <div>Please sign in to view your topics.</div>;

  return (
    <div>
      <h2>Your Topics</h2>
      {loading && <div>Loading...</div>}
      <ul>
        {projects.map(p => (
          <li key={p._id}>
            <Link to={`/topic/${p._id}`}>{p.title}</Link>
            <button onClick={() => handleDelete(p._id)} style={{ marginLeft: 8 }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
