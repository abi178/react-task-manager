import React, { useState } from "react";

function TaskItem({
  task,
  deleteTask,
  toggleTask,
  editTask,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleSave = () => {
    if (newText.trim() === "") return;

    editTask(task.id, newText);
    setIsEditing(false);
  };

  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      {isEditing ? (
        <>
          <input
            type="text"
            value={newText}
            onChange={(e) =>
              setNewText(e.target.value)
            }
          />

          <button onClick={handleSave}>
            Save
          </button>
        </>
      ) : (
        <>
          <span
            className={
              task.completed ? "completed" : ""
            }
          >
            {task.text}
          </span>

          <button
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
        </>
      )}

      <button
        className="delete-btn"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;