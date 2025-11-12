import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Hero from "./sections/Hero.jsx";
import Detail from "./sections/Detail.jsx";
import event from "./data/event.js";
import Kehadiran from "./sections/Kehadiran.jsx";
import Footer from "./sections/Footer.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Hero data={event} />
    <Detail />
    <Kehadiran />
    <Footer />
  </StrictMode>
);
