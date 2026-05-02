import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

export default function SearchBar() {
  const { query, setQuery } = useContext(StudentContext);

  return (
    <input
      value={query}
      placeholder="Search..."
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}