import { render } from "preact";

import "./style.css";
import { list } from "./assets/list";
import { useMemo } from "preact/hooks";
import { ToastContainer, toast } from "react-toastify";

export function App() {
  const word = useMemo(() => {
    const day = Math.floor(
      (Date.now() - new Date().getTimezoneOffset() * 60_000) / 86_400_000,
    );
    const word = list[day % list.length];
    return word;
  }, []);

  return (
    <button
      className="outer-container"
      onClick={() => {
        navigator.clipboard.writeText(word);
        toast(`"${word}" has been copied to clipboard!`);
      }}
    >
      <div className="inner-container">
        <span className="word">{word}</span>

        <div className="infotext">
          <span>This is a random starting word for Wordle!</span>
          <span>Click anywhere to copy!</span>
          <span>
            It is changed everyday, so you have an extra challenge for your
            game.
          </span>
        </div>
      </div>

      <span className="copyright">
        © 2026 Karol Czopek & Nora Heese. All rights reserved.
      </span>
    </button>
  );
}

const app = document.getElementById("app");
if (app)
  render(
    <>
      <App />
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        closeOnClick={true}
        theme="dark"
      />
    </>,
    app,
  );
