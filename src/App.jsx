
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Pricing from "./Pricing/Pricing";
import Confirmation from "./Confirmation/Confirmation";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Pricing />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </BrowserRouter>
  );
}
