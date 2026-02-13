import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { UsersProvider } from "./context/UsersContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <UsersProvider>
          <App />
        </UsersProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
