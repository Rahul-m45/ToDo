import { useState, useEffect } from "react";

function List() {
  
  const [value, setValue] = useState([]);

  
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("Task")) || [];
    setValue(stored);
  }, []);



  
  const deleteTask = () => {
    const id = parseInt(prompt("Enter the Task ID to delete:"));
    if (!id) return;

    const updatedTasks = value.filter(t => t.id !== id);
    setValue(updatedTasks);
    localStorage.setItem("Task", JSON.stringify(updatedTasks));
  };

  
  const editTask = () => {
    const id = parseInt(prompt("Enter the Task ID to edit:"));
    if (!id) return;

    const taskToEdit = value.find(t => t.id === id);
    if (!taskToEdit) {
      alert("Task not found!");
      return;
    }

    const newTaskName = prompt("Enter new Task:", taskToEdit.Task);
    const newDesc = prompt("Enter new Description:", taskToEdit.Des);

    const updatedTasks = value.map(t =>
      t.id === id ? { ...t, Task: newTaskName, Des: newDesc } : t
    );

    setValue(updatedTasks);
    localStorage.setItem("Task", JSON.stringify(updatedTasks));
  };

  return (
    <div>
      <h2>Task List</h2>
      <div>
        {value.map((t) => (
          <div key={t.id}>
            <h3>ID: {t.id}</h3>
            <p>Task: {t.Task}</p>
            <p>Description: {t.Des}</p>
            <div>
             <button onClick={editTask}>Edit Task </button>
            <button onClick={deleteTask}>Delete Task </button>
            </div>
            <hr />
          </div>
        ))}
      </div>

     

      <br />
     
    </div>
  );
}

export default List;
