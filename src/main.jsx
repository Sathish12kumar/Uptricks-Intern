import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import AllRouters from "./components/AllRouters.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AllRouters/>
  </BrowserRouter>
);
