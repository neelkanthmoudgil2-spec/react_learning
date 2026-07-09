function ItemCard({ isChecked, itemName, isleft, handleCardStateChange }) {
  return (
    <div className="card">
      <input
        type="checkbox"
        id={itemName}
        checked={isChecked}
        onChange={() => {
          handleCardStateChange(itemName, !isChecked, isleft, event);
        }}
      />
      <span>{itemName}</span>
    </div>
  );
}

export default ItemCard;
