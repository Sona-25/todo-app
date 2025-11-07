import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './styles/task.css'

function Task() {
  const [list, setList] = useState([]);
  const [task, setTask] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/todos")
      .then(res => setList(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => setTask(e.target.value);
  const handleSearch = (e) => setSearch(e.target.value);

  const filteredList = list.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleTask = () => {
    if (!task.trim()) return;

    if (editingId) {
      // Save edited task
      axios.put(`http://localhost:5000/todos/${editingId}`, { title: task })
        .then(() => {
          setList(list.map(item =>
            item.id === editingId ? { ...item, title: task } : item
          ));
          setTask("");
          setEditingId(null);
          alert("Task updated");
        })
        .catch(err => {
          console.error(err);
          alert("Failed to update task");
        });
    } else {
      // Add new task
      axios.post("http://localhost:5000/todos", { title: task })
        .then(res => {
          setList([...list, res.data]); 
          setTask("");
          alert("Task added");
        })
        .catch(err => {
          console.error(err);
          alert("Failed to add task");
        });
    }
  }

  const startEdit = (item) => {
    setEditingId(item.id);
    setTask(item.title);
  }

  const deleteTask = (id) => {
    axios.delete(`http://localhost:5000/todos/${id}`)
      .then(() => {
        setList(list.filter(item => item.id !== id));
        alert("Deleted successfully");
      })
      .catch(err => {
        console.error(err);
        alert("Failed to delete task");
      });
  }

  return (
    <div id="todo-app">
  <input
    className="search-input"
    value={search}
    onChange={handleSearch}
    placeholder="Search for the task"
  />

  <div className="task-input-container">
    <input
      className="task-input"
      value={task}
      onChange={handleChange}
      placeholder="Enter task"
    />
    <button onClick={handleTask}>{editingId ? "Save" : "Add Task"}</button>
  </div>

  <ul className="task-list">
    {filteredList.map(item => (
      <li key={item.id} className="task">
        <p>{item.title}</p>
        <div>
          <button className="edit-btn" onClick={() => startEdit(item)}>Edit</button>
          <button className="delete-btn" onClick={() => deleteTask(item.id)}>Delete</button>
        </div>
      </li>
    ))}
  </ul>
</div>

  );
}

export default Task;
