import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

var isLoggedin = true;

function conditionalRendering() {
  if (isLoggedin === true) {
    return <h1>Wolaaa</h1>;
  } else {
    return (
      <form>
        <input type="text" placeholder="Username"></input>
        <input type="text" placeholder="Password"></input>
        <button type="submit">Login</button>
      </form>
    );
  }
}
function App() {
  return <div className="container ">{conditionalRendering()}</div>;
}

export default App;
