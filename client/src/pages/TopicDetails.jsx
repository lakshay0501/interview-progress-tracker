import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import apiFetch from "../api";

export default function TopicDetails({ token }) {
  const { id } = useParams();
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (!token) return;
    apiFetch(`/tasks/${id}`, { token }).then(res => setTasks(Array.isArray(res) ? res : []));
  }, [id, token]);

  async function handleAdd(e) {
    e.preventDefault();
    if (!token) return;
    const body = { projectId: id, title, description };
    const res = await apiFetch('/tasks', { method: 'POST', body, token });
    if (res._id) {
      setTasks(prev => [...prev, res]);
      setTitle(''); setDescription('');
    }
  }

  async function toggleStatus(task) {
    const next = task.status === 'completed' ? 'pending' : 'completed';
    const res = await apiFetch(`/tasks/${task._id}`, { method: 'PUT', body: { status: next }, token });
    setTasks(prev => prev.map(t => t._id === res._id ? res : t));
  }

  if (!token) return <div>Please sign in to view this topic.</div>;

  return (
    <div>
      <h2>Topic Details</h2>

      <form onSubmit={handleAdd} style={{ marginBottom: 16 }}>
        <div>
          <label>Title</label>
          <input value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div>
          <label>Description</label>
          <input value={description} onChange={e => setDescription(e.target.value)} />
        </div>
        <button type="submit">Add Task</button>
      </form>

      <ul>
        {tasks.map(t => (
          <li key={t._id}>
            <strong>{t.title}</strong> — {t.description} — <em>{t.status}</em>
            <button style={{ marginLeft: 8 }} onClick={() => toggleStatus(t)}>Toggle</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
