
import { useState } from "react";

function TaskManager() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "KPMG Office", status: "pending", priority: "high" },
    { id: 2, title: "KPMG Office", status: "completed", priority: "medium" }
  ]);

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("low");

  const addTask = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title,
      status: "pending",
      priority
    };

    setTasks([...tasks, newTask]);
    setTitle("");
    setPriority("low");
  };

  const completeTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, status: "completed" }
        : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div>
      <h2>Task Manager</h2>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button type="submit">Add Task</button>
      </form>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <strong>{task.title}</strong> |
            {task.status} |
            {task.priority}

            {task.status !== "completed" && (
              <button onClick={() => completeTask(task.id)}>
                Complete
              </button>
            )}

            <button onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
