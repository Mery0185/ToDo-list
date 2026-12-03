import translations from "./l10n.js";

export default function Header(props) {
  const { amountOfToDos, lang, setLang } = props;

  return (
    <header>
      <h1>{translations[lang].title.replace("xxx", amountOfToDos)}</h1>
      <button onClick={() => setLang("en")}>English</button>
      <button onClick={() => setLang("ru")}>Russian</button>
      {translations[lang].current}:{lang}
      <hr />
    </header>
  );
}
