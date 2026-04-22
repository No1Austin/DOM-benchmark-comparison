import { useEffect, useRef, useState } from "react";
import "./App.css";

function makeTasks(count) {
  const priorities = ["Low", "Medium", "High"];
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `Task ${i + 1}`,
    priority: priorities[i % 3],
  }));
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [editingId, setEditingId] = useState(null);
  const [renderLabel, setRenderLabel] = useState("");
  const renderStart = useRef(null);

  useEffect(() => {
    if (renderStart.current !== null) {
      const end = performance.now();
      console.log(`${renderLabel}: ${(end - renderStart.current).toFixed(2)} ms`);
      renderStart.current = null;
      setRenderLabel("");
    }
  }, [tasks, renderLabel]);

  function addTask() {
    if (!taskName.trim()) return;
    const newTask = {
      id: Date.now(),
      name: taskName,
      priority,
    };
    setTasks([...tasks, newTask]);
    setTaskName("");
    setPriority("Medium");
  }

  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function startEdit(task) {
    setEditingId(task.id);
    setTaskName(task.name);
    setPriority(task.priority);
  }

  function updateTask() {
    setTasks(
      tasks.map((task) =>
        task.id === editingId
          ? { ...task, name: taskName, priority }
          : task
      )
    );
    setEditingId(null);
    setTaskName("");
    setPriority("Medium");
  }

  function loadTasks(count) {
    renderStart.current = performance.now();
    setRenderLabel(`Initial render (${count} tasks)`);
    setTasks(makeTasks(count));
  }

  function update50Tasks() {
    renderStart.current = performance.now();
    setRenderLabel("Update 50 tasks");
    setTasks((prev) =>
      prev.map((task, index) =>
        index < 50
          ? { ...task, name: `${task.name} Updated`, priority: "High" }
          : task
      )
    );
  }

  function delete50Tasks() {
    renderStart.current = performance.now();
    setRenderLabel("Delete 50 tasks");
    setTasks((prev) => prev.slice(50));
  }

  return (
    <div className="container">
      <h1>React To-Do Benchmark</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Task name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        {editingId ? (
          <button onClick={updateTask}>Update Task</button>
        ) : (
          <button onClick={addTask}>Add Task</button>
        )}
      </div>

      <div className="benchmarks">
        <button onClick={() => loadTasks(100)}>Render 100</button>
        <button onClick={() => loadTasks(500)}>Render 500</button>
        <button onClick={() => loadTasks(1000)}>Render 1000</button>
        <button onClick={update50Tasks}>Update 50</button>
        <button onClick={delete50Tasks}>Delete 50</button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className="task-item">
            <span>
              {task.name} - <strong>{task.priority}</strong>
            </span>
            <div>
              <button onClick={() => startEdit(task)}>Edit</button>
              <button onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}