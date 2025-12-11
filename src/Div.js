export default function Div({ onActive, onCompleted, onAll, view }) {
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
