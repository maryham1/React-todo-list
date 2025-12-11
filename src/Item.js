export default function Item({ itemObj, onTogggle, onDelete }) {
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
