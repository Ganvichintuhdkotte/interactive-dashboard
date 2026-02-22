import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // useEffect to log state changes
  useEffect(() => {
    console.log("Tasks updated:", tasks);
  }, [tasks]);

  useEffect(() => {
    console.log("Theme changed:", darkMode);
  }, [darkMode]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false
    };

    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <h1>Interactive Task Dashboard</h1>

      <button
        className="theme-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        Toggle {darkMode ? "Light" : "Dark"} Mode
      </button>

      <TaskForm addTask={addTask} />

      <TaskList
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
      />

      <div className="summary">
        Total Tasks: {tasks.length} | Completed: {completedCount}
      </div>
    </div>
  );
}

export default App;