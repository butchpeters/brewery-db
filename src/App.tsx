import { StrictMode } from "react";
import { BreweryListScreen } from "./screens/BreweryListScreen";

function App() {
  return (
    <StrictMode>
      <header className="flex justify-center h-10 bg-gray-600 border-1">
        <h1 className="text-2xl">Brewery DB</h1>
      </header>
      <BreweryListScreen />
    </StrictMode>
  );
}

export default App;
