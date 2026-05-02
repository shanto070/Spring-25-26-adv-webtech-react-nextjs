import StudentCard from "./components/StudentCard";
import DashboardHeader from "./components/DashboardHeader";

function App() {
  const students = [
    {
      id: "1",
      name: "John",
      major: "CSE",
      gpa: 3.8,
      courses: ["DS", "Algo"]
    },
    {
      id: "2",
      name: "Anna",
      major: "EEE",
      gpa: 3.5,
      courses: ["Circuit"]
    }
  ];

  return (
    <>
      <DashboardHeader />

      {students.map((s) => (
        <StudentCard key={s.id} {...s} />
      ))}
    </>
  );
}

export default App;