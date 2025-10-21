import React, { useState } from "react";
import LandingPage from "./components/LandingPage";
import ProductSelectionPage from "./components/ProductSelectionPage";
import "./App.css";

function App() {
  const [started, setStarted] = useState(false);

  return (
    <div className="App">
      {!started ? (
        <LandingPage onStart={() => setStarted(true)} />
      ) : (
        <ProductSelectionPage />
      )}
    </div>
  );
}

export default App;
