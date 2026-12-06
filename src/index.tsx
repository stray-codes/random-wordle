import { render } from "preact";

import "./style.css";
import { list } from "./assets/list";

export function App() {
  const day = Math.floor(
    (Date.now() - new Date().getTimezoneOffset() * 60_000) / 86_400_000,
  );
  const word = list[day % list.length];

  return (
    <div>
      <span>{word}</span>
    </div>
  );
}

const app = document.getElementById("app");
if (app) render(<App />, app);
