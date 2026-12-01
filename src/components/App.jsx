import { useState } from "react";
import { ToDoItem } from "./ToDoItem";
import { InputArea } from "./InputArea";

export function App() {
  const [list, setList] = useState([]);

  function addItem(inputText) {
    setList((prevList) => {
      return [...prevList, inputText];
    });
    console.log(inputText);
  }

  function deleteItem(id) {
    setList((prevList) => {
      return prevList.filter((item, index) => {
        return index !== id;
      })
    })
  }

  return (
    <div className="container">
      <div className="heading">
        <h1>To Do List</h1>
      </div>

      <InputArea addItem={addItem}/>

      <div>
        <ul>
          {list.map((toDoItem, index) => (
            <ToDoItem
              key={index}
              id={index}
              text={toDoItem}
              onChecked={deleteItem}
             />
          ))}
        </ul>
      </div>
    </div>
  );
}
