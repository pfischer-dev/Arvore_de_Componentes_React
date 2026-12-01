import { useState } from "react";

export function InputArea(props) {
  const [inputText, setInputText] = useState("");

  function HandleChange(event) {
    const newValue = event.target.value;
    console.log(newValue);
    setInputText(newValue);
  }

  return (
    <div className="form">
      <input onChange={HandleChange} type="text" value={inputText} />
      <button 
        onClick={() => {
          props.addItem([inputText])
          setInputText("");
        }}>

        <span>Add</span>
      
      </button>
    </div>
  )
}
