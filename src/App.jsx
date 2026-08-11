import { useState } from "react";
import UserProfile from "./UserProfile";
import Counter from "./Counter";
import "./App.css";

function App() {
  const [username, setUsername] = useState("Abdou");

  return (
    <div className="app">
      <h1>React Debugging Lab</h1>

      <UserProfile
        name={username}
        profession="Full Stack Developer"
      />

      <Counter />

      <button onClick={() => setUsername("Developer")}>
        Change Username
      </button>
    </div>
  );
}

export default App;