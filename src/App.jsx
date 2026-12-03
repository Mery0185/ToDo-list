import { useEffect, useState } from "react";
import Header from "./Header.jsx";
import ToDoList from "./ToDoList.jsx";

// Hoisting state variable, prop drilling

const defaultLanguage = localStorage.getItem("currentLanguage");

export default function App() {
  // Hoisting state variable,
  const [todos, setToDos] = useState([]);
  const [lang, setLang] = useState(defaultLanguage || "en");

  useEffect(() => {
    localStorage.setItem("currentLanguage", lang);
  }, [lang]);
  return (
    <div>
      <Header lang={lang} setLang={setLang} amountOfToDos={todos.length} />
      <ToDoList lang={lang} todos={todos} setToDos={setToDos} />
    </div>
  );
}
