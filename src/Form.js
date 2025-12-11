import { useState } from "react";

export default function Form({ onAddItem }) {
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!description) return;
    const newItems = {
      description,
      id: new Date(),
      packed: false,
    };
    onAddItem(newItems);
    setDescription("");
    //console.log(newItems);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="input-item"
        placeholder="create new task.."
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
    </form>
  );
}
