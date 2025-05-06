import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App.jsx";
import { Details } from "./Details.jsx";

export function Routeur() {
  return (
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<App />} />
            <Route path="/details/:tvshowId" element={<Details />} />
        </Routes>
      </BrowserRouter>
  );
}