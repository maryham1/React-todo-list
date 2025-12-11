//import "./tailwind.css";
import { useState } from "react";
const items = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: true },
  { id: 2, description: "Charger", quantity: 1, packed: false },
];
function App() {
  const [inputItem, setInputItem] = useState([]);
  const [activeItems, setActiveItems] = useState([]);
  const [view, setView] = useState("");
  const [completeditems, setCompletedItems] = useState([]);
  function handleAddItem(inputItem) {
    setInputItem((item) => [...item, inputItem]);
  }

  function handleToggle(id) {
    setInputItem((inputItem) =>
      inputItem.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }
  function handleDelete(id) {
    setInputItem((inputItem) => inputItem.filter((item) => item.id !== id));
  }
  function handleActive() {
    setView("active");
    setActiveItems(() => inputItem.filter((item) => item.packed === false));
  }
  function handleCompleted() {
    setView("completed");
    setCompletedItems(() => inputItem.filter((item) => item.packed));
  }
  function handleAll() {
    setView("all");
  }

  return (
    <div>
      <div>
        <picture>
          <source
            media="(max-width: 476px)"
            srcSet="/images/bg-mobile-dark.jpg"
          />

          <img
            src="/images/bg-desktop-dark.jpg"
            className="image-part"
            alt="image"
          />
        </picture>
      </div>
      <div className="centered-form">
        <Form onAddItem={handleAddItem} />
        <ItemSpace
          inputItem={inputItem}
          onTogggle={handleToggle}
          onDelete={handleDelete}
          view={view}
          activeItems={activeItems}
          completeditems={completeditems}
        />
        <Div
          onActive={handleActive}
          onCompleted={handleCompleted}
          onAll={handleAll}
          view={view}
        />
      </div>
    </div>
  );
}
function Form({ onAddItem }) {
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
function ItemSpace({
  inputItem,
  onTogggle,
  onDelete,
  view,
  activeItems,
  completeditems,
}) {
  const numOfItem = inputItem.length;

  const getItemToShow =
    view === "active"
      ? activeItems
      : view === "completed"
      ? completeditems
      : inputItem;
  // console.log(view);
  console.log(activeItems);
  console.log(getItemToShow);

  return (
    <div>
      <ul className="list-background">
        {getItemToShow.map((item) => (
          <Item
            itemObj={item}
            key={item.quantity}
            onTogggle={onTogggle}
            onDelete={onDelete}
          />
        ))}
        <div className="left-item-div">
          <p style={{ color: "white" }}>
            {numOfItem === 0
              ? "Start adding your wish"
              : `${numOfItem} items left`}
          </p>
          <p style={{ color: "white" }}>clear </p>
        </div>
      </ul>
    </div>
  );
}
function Item({ itemObj, onTogggle, onDelete }) {
  return (
    <li className="list-item">
      <input
        type="checkbox"
        checked={itemObj.packed}
        value={itemObj.packed}
        onChange={() => onTogggle(itemObj.id)}
      />
      <span
        style={itemObj.packed ? { textDecorationLine: "line-through" } : {}}
      >
        {itemObj.description}
      </span>
      <button className="cancel-button " onClick={() => onDelete(itemObj.id)}>
        ❌
      </button>
    </li>
  );
}
function Div({ onActive, onCompleted, onAll, view }) {
  return (
    <div className="left-item-div-active ">
      <p onClick={onAll} className={`${view === "all" && "color-blue"}`}>
        All
      </p>
      <p onClick={onActive} className={`${view === "active" && "color-blue"}`}>
        Active
      </p>
      <p
        onClick={onCompleted}
        className={`${view === "completed" && "color-blue"}`}
      >
        Completed
      </p>
    </div>
  );
}
export default App;
