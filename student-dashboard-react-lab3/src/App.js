import { useContext } from "react";
import { StudentContext } from "./context/StudentContext";

import DashboardHeader from "./components/DashboardHeader";
import AddStudentForm from "./components/AddStudentForm";
import StudentCard from "./components/StudentCard";
import SearchBar from "./components/SearchBar";

function App() {
  const { students, query } = useContext(StudentContext);

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <DashboardHeader />
      <AddStudentForm />
      <SearchBar />

      {filtered.map((s) => (
        <StudentCard key={s.id} {...s} />
      ))}
    </>
  );
}

export default App;