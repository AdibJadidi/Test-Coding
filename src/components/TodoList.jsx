import { useState } from "react";

export default function TodoList() {
  const [list, setList] = useState([]);
  const [task, setTask] = useState();
  const addNewTask = () => {
    setList([
      ...list,
      {
        id: Date.now(),
        title: task,
        done: false,
      },
    ]);
    setTask("");
  };
  const toggleTodo = (id) => {
    const newList = list.map((item) =>
      item.id === id ? { ...item, done: !item.done } : item
    );
    setList(newList);
  };
  return (
    <>
      <input value={task} onChange={(e) => setTask(e.target.value)} />
      <button onClick={() => addNewTask()}>Add</button>

      {console.log("list", list)}
      {list.map((item) => (
        <div>
          <span>{item.title}</span>
          <button
            onClick={() => {
              toggleTodo(item.id);
            }}
          >
            {item.done ? "Finish" : "Mark as Done"}
          </button>
        </div>
      ))}
    </>
  );
}
