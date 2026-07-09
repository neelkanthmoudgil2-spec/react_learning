import { useState, useEffect } from "react";
import List from "./List";
import "./style.css";

function Transfer() {
  const [leftList, setLeftList] = useState([
    { name: "HTML", isChecked: false, isLeft: true },
    { name: "JavaScript", isChecked: false, isLeft: true },
    { name: "CSS", isChecked: false, isLeft: true },
    { name: "TypeScript", isChecked: false, isLeft: true },
  ]);

  const [rightList, setRightList] = useState([
    { name: "React", isChecked: false, isLeft: false },
    { name: "Angular", isChecked: false, isLeft: false },
    { name: "Vue", isChecked: false, isLeft: false },
    { name: "Svelte", isChecked: false, isLeft: false },
  ]);

  // LEARN THESE //
  // map
  // filter
  // find
  // some
  // every
  // reduce

  // DERIVED STATES - Updated every time function compoennt gets re-rendered //
  const leftBtnDisable = !rightList.some((item) => item.isChecked);
  const rightBtnDisable = !leftList.some((item) => item.isChecked);
  const leftAllBtnDisable = rightList.length === 0;
  const rightAllBtnDisable = leftList.length === 0;

  // re-implement it //
  const handleCardStateChange = (name, isChecked, isleft, event) => {
    const listArr = isleft ? [...leftList] : [...rightList];

    for (let i = 0; i < listArr.length; i++) {
      if (listArr[i].name === name) {
        listArr[i].isChecked = isChecked;
      }
    }

    isleft ? setLeftList(listArr) : setRightList(listArr);
  };

  const passToOtherList = (toLeft) => {
    const passArr = toLeft ? [...leftList] : [...rightList];
    const listTraverseArr = toLeft ? [...rightList] : [...leftList];
    const listUpdateArr = [];

    for (let i = 0; i < listTraverseArr.length; i++) {
      if (listTraverseArr[i]?.isChecked) {
        const item = {
          ...listTraverseArr[i],
          isChecked: false,
          isLeft: !listTraverseArr[i].isLeft,
        };
        passArr.push(item);
      } else {
        listUpdateArr.push(listTraverseArr[i]);
      }
    }

    toLeft ? setLeftList(passArr) : setRightList(passArr);
    toLeft ? setRightList(listUpdateArr) : setLeftList(listUpdateArr);
  };

  const passAllToOtherList = (toLeft) => {
    if (toLeft) {
      const rightArr = rightList.map((item) => {
        return { ...item, isChecked: false, isLeft: true };
      });
      setLeftList([...leftList, ...rightArr]);
      setRightList([]);
    } else {
      const leftArr = leftList.map((item) => {
        return { ...item, isChecked: false, isLeft: false };
      });
      setRightList([...rightList, ...leftArr]);
      setLeftList([]);
    }
  };

  return (
    <div className="container">
      <div className="List">
        <List
          itemList={leftList}
          handleCardStateChange={handleCardStateChange}
        />
      </div>

      <div className="controls">
        <button
          onClick={() => {
            passAllToOtherList(true);
          }}
          disabled={leftAllBtnDisable}
        >
          {"<<"}
        </button>
        <button
          onClick={() => {
            passToOtherList(true);
          }}
          disabled={leftBtnDisable}
        >
          {"<"}
        </button>
        <button
          onClick={() => {
            passToOtherList(false);
          }}
          disabled={rightBtnDisable}
        >
          {">"}
        </button>
        <button
          onClick={() => {
            passAllToOtherList(false);
          }}
          disabled={rightAllBtnDisable}
        >
          {">>"}
        </button>
      </div>

      <div className="List">
        <List
          itemList={rightList}
          handleCardStateChange={handleCardStateChange}
        />
      </div>
    </div>
  );
}

export default Transfer;
