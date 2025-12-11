//import "./tailwind.css";
import { useState } from "react";
import Form from "./Form";
import ItemSpace from "./ItemSpace";
import Div from "./Div";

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

  function handleClear() {
    setInputItem([]);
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
          onClear={handleClear}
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
export default App;
