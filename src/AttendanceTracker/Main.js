import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import CheckIn from "./CheckIn";
import CheckOut from "./CheckOut";
import Tracker from "./Tracker";

function Main() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/check-in" element={<CheckIn />} />
        <Route path="/check-out" element={<CheckOut />} />
        <Route path="/tracker" element={<Tracker />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Main;