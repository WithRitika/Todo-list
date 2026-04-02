import "./styles.css";
import { useState } from "react";
export default function Todo() {
  const [newTask, setNewTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (newTask.trim() !== "") {
      setTasks([...tasks, newTask.trim()]);
      setNewTask("");
    }
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="app">
      <div className="todo-container">
        <div className="todo-header">
          <h1>To-Do List</h1>
          <button className="export-btn">Export to Excel</button>
        </div>

        <div className="add-task">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a new task..."
          />
          <button className="add-btn" onClick={addTask}>
            Add
          </button>
        </div>

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty-message">No tasks yet! 🎉</p>
          ) : (
            tasks.map((task, index) => (
              <div key={index} className="task-item">
                <span>{task}</span>
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
