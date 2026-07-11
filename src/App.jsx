import { useState } from "react";
import "./App.css";
import PageRouting from "./Components/PageRouting/Index";
import { UIProvider } from "./Components/Pages/Inventory/context/UIContext";

function App() {
  return (
    <UIProvider>
      <PageRouting />
    </UIProvider>
  );
}

export default App;
