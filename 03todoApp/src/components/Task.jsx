import React, { useState } from "react";
import { useTasks } from "../contexts/TaskContext";

function Task() {
  const { tasks, toggleTask, deleteTask } = useTasks();
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const handleSave = (id) => {
    // Update the task text
    tasks.forEach((task) => {
      if (task.id === id) {
        task.text = editText;
      }
    });
    setEditingId(null);
    setEditText("");
  };

  return tasks.map((task) => (
    <div className="flex gap-2 w-full justify-between" key={task.id}>
      <div className="flex gap-2">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />
        {editingId === task.id ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="bg-transparent border-white/50 focus:border-blue-500 focus:outline-none"
          />
        ) : (
          <span className={task.completed ? "line-through" : ""}>
            {task.text}
          </span>
        )}
      </div>

      <div className="flex gap-3 self-end">
        {editingId !== task.id ? (
          <div
            className="group relative cursor-pointer"
            onClick={() => handleEdit(task)}
          >
            <div className="p-1">📝</div>
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 p-2 bg-gray-800 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
              Edit task
            </div>
          </div>
        ) : (
          <div
            className="group relative cursor-pointer"
            onClick={() => handleSave(task.id)}
          >
            <div className="p-1">📃</div>
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 p-2 bg-gray-800 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
              Save task
            </div>
          </div>
        )}
        <div
          className="group relative cursor-pointer"
          onClick={() => deleteTask(task.id)}
        >
          <div className="p-1">❌</div>
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 p-2 bg-gray-800 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
            Remove task
          </div>
        </div>
      </div>
    </div>
  ));
}

export default Task;
