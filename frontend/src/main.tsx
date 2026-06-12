import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

import { NGOProvider } from "./context/NGOContext";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <NGOProvider>
      <App />
    </NGOProvider>
  </React.StrictMode>
);