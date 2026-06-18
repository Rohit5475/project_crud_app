import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");

  const [description, setDescription] =
    useState("");

  const [editId, setEditId] = useState(null);

  const fetchTasks = async () => {
    const res = await axios.get(
      "http://localhost:3000/api/tasks"
    );

    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();

    const task = {
      title,
      description
    };

    if (editId) {
      await axios.put(
        `http://localhost:3000/api/tasks/${editId}`,
        task
      );

      setEditId(null);

    } else {

      await axios.post(
        "http://localhost:3000/api/tasks",
        task
      );
    }

    setTitle("");
    setDescription("");

    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(
      `http://localhost:3000/api/tasks/${id}`
    );

    fetchTasks();
  };

  const editTask = (task) => {

    setTitle(task.title);

    setDescription(
      task.description
    );

    setEditId(task._id);
  };

  return (
    <div>

      <h1>Task Manager</h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
        />

        <button>
          {editId
            ? "Update Task"
            : "Add Task"}
        </button>

      </form>

      <hr />

      {tasks.map((task) => (
        <div key={task._id}>

          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <p>{task.status}</p>

          <button
            onClick={() =>
              editTask(task)
            }
          >
            Edit
          </button>

          <button
            onClick={() =>
              deleteTask(task._id)
            }
          >
            Delete
          </button>

        </div>
      ))}
    </div>
  );
}

export default App;