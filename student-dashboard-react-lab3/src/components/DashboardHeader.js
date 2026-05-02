import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function DashboardHeader() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      <h1>Student Dashboard</h1>
      <p>Theme: {theme}</p>

      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}