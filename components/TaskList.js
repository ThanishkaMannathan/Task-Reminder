function TaskList({ tasks, deleteTask, toggleComplete }) {
  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          <span
            onClick={() => toggleComplete(index)}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              cursor: "pointer",
            }}
          >
            {task.text}
          </span>

          <button onClick={() => deleteTask(index)}>❌</button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;