
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home";
import Acordes from "./pages/acordes";
import Musica from "./pages/Musica"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/acordes" element={<Acordes />} />
        <Route path="/musica/:id" element={<Musica/>}/>
      </Routes>
    </BrowserRouter>
  );
}
