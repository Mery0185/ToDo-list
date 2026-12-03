import { useEffect, useState } from "react";
import translations from "./l10n.js";

export default function ToDoList(props) {
  const { todos, setToDos, lang } = props;
  const [text, setText] = useState("");

  useEffect(() => {
    const url = "https://jsonplaceholder.typicode.com/todos";
    fetch(url)
      .then((response) => response.json())
      .then((result) => {
        const convertedTodos = result.map((x) => x.title);
        setToDos(convertedTodos);
      });
  }, []);

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTodos = [...todos, text];
    setToDos(newTodos);
    setText("");
  };

  const handleClick = (index) => {
    const newToDos = todos.filter((x, i) => {
      return i !== index;
    });
    setToDos(newToDos);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={text} onChange={handleChange}></input>
      <ul>
        {todos.map((item, index) => (
          <li
            onClick={() => {
              handleClick(index);
            }}
          >
            {translations[lang].todo}: {item}
          </li>
        ))}
        {/* <li>Buy a tea</li>
        <li>Go to a cinema</li>
        <li>Meet with freands</li> */}
      </ul>
    </form>
  );
}
