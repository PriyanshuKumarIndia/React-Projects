import React, { useState } from "react";
import Task from "./Task";
import { useTasks } from "../contexts/TaskContext";

function Body() {
  const [task, setTask] = useState("");
  const { tasks, addTask } = useTasks();

  const handleAddTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      setTask("");
      return;
    }
    addTask(task);
    setTask("");
  };

  return (
    <>
      <div className="flex text-white text-center">
        <input
          className="border-2 rounded-2xl rounded-r-none p-2 bg-white/10 text-white placeholder:text-gray-300 focus:outline-none focus:border-blue-500 transition-colors w-lg"
          type="text"
          placeholder="What's in your mind.."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button
          className="bg-gray-500 text-white px-4 py-2 rounded-2xl rounded-l-none hover:bg-gray-600 transition-colors cursor-pointer"
          onClick={handleAddTask}
        >
          Add
        </button>
      </div>
      <div className="w-full flex flex-col items-start mt-2 text-white justify-between">
        {tasks.length === 0 && (
          <div className="self-center">
            <p className="text-sm text-gray-300">
              No tasks added yet. Start by adding a task above.
            </p>
          </div>
        )}
        {tasks.length > 0 && <Task />}
      </div>
    </>
  );
}

export default Body;
