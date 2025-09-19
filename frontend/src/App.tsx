import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "./components/HomePage";
import { SendMessagePage } from "./components/SendMessagePage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/messages" element={<SendMessagePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
