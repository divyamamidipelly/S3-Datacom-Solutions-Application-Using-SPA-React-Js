import { Routes, Route } from "react-router-dom";

import Header from "./Header";
import Footer from "./Footer";

import Home from "./Home";
import Whatwebuild from "./Whatwebuild";
import Howwebuild from "./Howwebuild";
import Solutions from "./Solutions";
import Insights from "./Insights";
import Careers from "./Careers";
import Contact from "./Contact";

export default function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/whatwebuild" element={<Whatwebuild />} />
        <Route path="/howwebuild" element={<Howwebuild />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}