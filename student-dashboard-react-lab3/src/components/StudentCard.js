import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

export default function StudentCard({ id, name, major, gpa, courses }) {
  const { removeStudent } = useContext(StudentContext);

  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{major}</p>
      <p>GPA: {gpa}</p>

      <button onClick={() => removeStudent(id)}>
        Remove
      </button>

      <div>
        {courses?.map((c, i) => (
          <span key={i} className="tag">{c}</span>
        ))}
      </div>
    </div>
  );
}