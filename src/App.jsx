import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem('tasks');
    return storedTasks ? JSON.parse(storedTasks) : [];
  });

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const getCurrentDateTime = () => {
    const now = new Date();
    return now.toLocaleString();
  };

  const handleAddTask = () => {
    if (title.trim() === '') return;

    const task = {
      title,
      description,
      time: getCurrentDateTime()
    };

    if (editIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = task;
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      setTasks([...tasks, task]);
    }

    setTitle('');
    setDescription('');
  };

  const handleEditTask = (index) => {
    setTitle(tasks[index].title);
    setDescription(tasks[index].description);
    setEditIndex(index);
  };

  const handleDeleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="app-container">
      <div className="todo-box">
        <h1>📝 To-Do List</h1>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="textarea-section">
          <textarea
            placeholder="Enter description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>

        <button className="add-button" onClick={handleAddTask}>
          {editIndex !== null ? 'Update Task' : 'Add Task'}
        </button>

        <ul className="task-list">
          {tasks.length === 0 ? (
            <p className="no-task">No tasks yet</p>
          ) : (
            tasks.map((task, index) => (
              <li key={index}>
                <div className="task-content">
                  <h3>{task.title}</h3>
                  <p className="desc">{task.description}</p>
                  <p className="time">{task.time}</p>
                </div>
                <div className="actions">
                  <button className="edit" onClick={() => handleEditTask(index)}>✏️</button>
                  <button className="delete" onClick={() => handleDeleteTask(index)}>❌</button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};

export default App;
