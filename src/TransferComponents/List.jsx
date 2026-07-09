import ItemCard from "./ItemCard";

function List({ itemList, handleCardStateChange }) {
  return (
    <div className="list">
      {itemList.map((item) => {
        return (
          <ItemCard
            key={item.name} // added //
            isChecked={item?.isChecked}
            itemName={item?.name}
            isleft={item?.isLeft}
            handleCardStateChange={handleCardStateChange}
          />
        );
      })}
    </div>
  );
}

export default List;
