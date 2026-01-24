import "./App.css";
import Box from "./components/Box";

function App() {
  return (
    <div className="relative flex flex-col gap-5">
      <h1>React Easy Store Test</h1>
      <div className="relative flex flex-col gap-5">
        <Box />

        <Box />
      </div>
    </div>
  );
}

export default App;
