import { useState, useEffect } from "react";
import StudentCard from "./components/StudentCard";

function App() {
  const [students, setStudents] = useState([]);
  const [query, setQuery] = useState("");

  // Fake API
  useEffect(() => {
    setTimeout(() => {
      setStudents([
        { id: "1", name: "John", major: "CSE", gpa: 3.8, courses: ["DS"] },
        { id: "2", name: "Anna", major: "EEE", gpa: 3.5, courses: ["Circuit"] }
      ]);
    }, 1500);
  }, []);

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    document.title = `Students: ${filtered.length}`;
  }, [filtered]);

  return (
    <>
      <input
        placeholder="Search..."
        onChange={(e) => setQuery(e.target.value)}
      />

      {filtered.map((s) => (
        <StudentCard key={s.id} {...s} />
      ))}
    </>
  );
}

export default App;