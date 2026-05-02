import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import { ThemeProvider } from "./context/ThemeContext";
import { StudentProvider } from "./context/StudentContext";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <ThemeProvider>
    <StudentProvider>
      <App />
    </StudentProvider>
  </ThemeProvider>
);