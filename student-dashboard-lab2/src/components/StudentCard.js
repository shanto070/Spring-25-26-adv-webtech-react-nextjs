import { useState } from "react";

export default function StudentCard({ name, gpa }) {
  const [fav, setFav] = useState(false);

  return (
    <div>
      <h3>{name}</h3>
      <p>GPA: {gpa}</p>

      <button onClick={() => setFav(!fav)}>
        {fav ? "★ Favorite" : "☆ Add"}
      </button>
    </div>
  );
}