import Item from "./Item";

export default function ItemSpace({
  inputItem,
  onTogggle,
  onDelete,
  view,
  activeItems,
  completeditems,
  onClear,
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
          <p onClick={onClear} style={{ color: "white", cursor: "pointer" }}>
            Clear
          </p>
        </div>
      </ul>
    </div>
  );
}
