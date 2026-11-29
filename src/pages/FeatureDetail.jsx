import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { features } from "../data.js";

/* Reads/writes a value in localStorage so data survives a refresh */
function useStored(key, initial) {
  const [v, setV] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} }, [key, v]);
  return [v, setV];
}

function Planner() {
  const [tasks, setTasks] = useStored("sh-tasks", []);
  const [text, setText] = useState("");
  const add = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  };
  const done = tasks.filter((t) => t.done).length;
  return (
    <>
      <form onSubmit={add} className="input-group mb-3">
        <input className="form-control" placeholder="New task, e.g. Read chapter 4" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-accent">Add task</button>
      </form>
      {tasks.length === 0 && <p className="text-muted">No tasks yet. Add your first one above.</p>}
      <ul className="list-group">
        {tasks.map((t) => (
          <li key={t.id} className="list-group-item d-flex align-items-center gap-2">
            <input type="checkbox" className="form-check-input mt-0" checked={t.done}
              onChange={() => setTasks(tasks.map((x) => x.id === t.id ? { ...x, done: !x.done } : x))} />
            <span className={"flex-grow-1 " + (t.done ? "text-decoration-line-through text-muted" : "")}>{t.text}</span>
            <button className="btn btn-sm btn-outline-danger" onClick={() => setTasks(tasks.filter((x) => x.id !== t.id))}>Delete</button>
          </li>
        ))}
      </ul>
      {tasks.length > 0 && (
        <div className="progress mt-3" role="progressbar" aria-label="Progress">
          <div className="progress-bar" style={{ width: `${(done / tasks.length) * 100}%` }}>{done}/{tasks.length}</div>
        </div>
      )}
    </>
  );
}

function Pomodoro() {
  const [mode, setMode] = useState("focus");
  const [left, setLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [running]);
  useEffect(() => {
    if (left <= 0) {
      const next = mode === "focus" ? "break" : "focus";
      setMode(next); setLeft(next === "focus" ? 25 * 60 : 5 * 60);
    }
  }, [left, mode]);
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <div className="text-center">
      <p className="mb-0 text-muted">{mode === "focus" ? "Focus time" : "Break time"}</p>
      <div className="timer">{mm}:{ss}</div>
      <button className="btn btn-accent me-2" onClick={() => setRunning(!running)}>{running ? "Pause" : "Start"}</button>
      <button className="btn btn-outline-secondary" onClick={() => { setRunning(false); setMode("focus"); setLeft(25 * 60); }}>Reset</button>
    </div>
  );
}

function Gpa() {
  const [rows, setRows] = useStored("sh-gpa", [{ name: "", credits: 3, grade: 4 }]);
  const change = (i, k, v) => setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  const credits = rows.reduce((s, r) => s + Number(r.credits || 0), 0);
  const points = rows.reduce((s, r) => s + Number(r.credits || 0) * Number(r.grade || 0), 0);
  return (
    <>
      {rows.map((r, i) => (
        <div className="row g-2 mb-2" key={i}>
          <div className="col-12 col-sm-5"><input className="form-control" placeholder="Course" value={r.name} onChange={(e) => change(i, "name", e.target.value)} /></div>
          <div className="col-5 col-sm-3"><input type="number" min="0" className="form-control" aria-label="Credits" value={r.credits} onChange={(e) => change(i, "credits", e.target.value)} /></div>
          <div className="col-5 col-sm-3"><input type="number" min="0" max="4" step="0.1" className="form-control" aria-label="Grade points" value={r.grade} onChange={(e) => change(i, "grade", e.target.value)} /></div>
          <div className="col-2 col-sm-1"><button className="btn btn-outline-danger w-100" aria-label="Remove course" onClick={() => setRows(rows.filter((_, j) => j !== i))}>×</button></div>
        </div>
      ))}
      <button className="btn btn-outline-secondary" onClick={() => setRows([...rows, { name: "", credits: 3, grade: 4 }])}>Add course</button>
      <h3 className="mt-4">GPA: {credits ? (points / credits).toFixed(2) : "–"}</h3>
    </>
  );
}

const tools = { planner: Planner, pomodoro: Pomodoro, gpa: Gpa };

export default function FeatureDetail() {
  const { id } = useParams(); // dynamic route parameter
  const feature = features.find((f) => f.id === id);
  if (!feature) return <p>Feature not found. <Link to="/features">Back to features</Link></p>;
  const Tool = tools[id];
  return (
    <div className="mx-auto" style={{ maxWidth: 700 }}>
      <Link to="/features">‹ All features</Link>
      <h1 className="mt-2">{feature.icon} {feature.name}</h1>
      <p className="text-muted mb-4">{feature.long}</p>
      <div className="panel"><Tool /></div>
    </div>
  );
}
