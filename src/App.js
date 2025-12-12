import logo from "./logo.svg";
import "./App.css";
import { handleCortexRoute } from "./api/cortextRoute.ts";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <input type="button" value="teste" onClick={handleCortexRoute} />
      </header>
    </div>
  );
}

export default App;
