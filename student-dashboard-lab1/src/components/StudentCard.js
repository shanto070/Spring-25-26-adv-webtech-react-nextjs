import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

export default function StudentCard({ name, id, gpa, major, courses }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>ID: {id}</p>
      <p>Major: {major}</p>

      <StatBadge label="GPA" value={gpa} />

      <div>
        {courses.map((c, i) => (
          <CourseTag key={i} courseName={c} />
        ))}
      </div>
    </div>
  );
}