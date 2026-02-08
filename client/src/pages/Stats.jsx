import { useEffect, useState } from "react";
import apiFetch from "../api";

export default function Stats({ token }) {
  const [counts, setCounts] = useState({ projects: 0, tasks: 0 });

  useEffect(() => {
    if (!token) return;
    // Get projects and tasks (simple client-side aggregation)
    apiFetch('/projects', { token }).then(projects => {
      const p = Array.isArray(projects) ? projects.length : 0;
      // fetch tasks for each project (simple)
      if (Array.isArray(projects) && projects.length > 0) {
        Promise.all(projects.map(pr => apiFetch(`/tasks/${pr._id}`, { token }))).then(results => {
          const t = results.reduce((acc, r) => acc + (Array.isArray(r) ? r.length : 0), 0);
          setCounts({ projects: p, tasks: t });
        }).catch(() => setCounts({ projects: p, tasks: 0 }));
      } else setCounts({ projects: p, tasks: 0 });
    }).catch(()=>{});
  }, [token]);

  if (!token) return <div>Please sign in to see stats.</div>;

  return (
    <div>
      <h2>Stats</h2>
      <div>Projects: {counts.projects}</div>
      <div>Tasks: {counts.tasks}</div>
    </div>
  );
}
