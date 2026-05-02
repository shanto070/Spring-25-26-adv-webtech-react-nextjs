import { useState, useContext, useEffect } from "react";
import { StudentContext } from "../context/StudentContext";

export default function AddStudentForm() {
  const { students, addStudent } = useContext(StudentContext);

  const [form, setForm] = useState({
    name: "",
    id: "",
    major: "",
    gpa: "",
    courses: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (success) {
      const t = setTimeout(() => setSuccess(false), 3000);
      return () => clearTimeout(t);
    }
  }, [success]);

  const validate = () => {
    let err = {};

    if (!form.name) err.name = "Name required";

    if (!form.id || isNaN(form.id)) err.id = "ID must be numeric";
    if (students.find(s => s.id === form.id))
      err.id = "ID already exists";

    if (!form.major) err.major = "Major required";

    const gpa = parseFloat(form.gpa);
    if (isNaN(gpa) || gpa < 0 || gpa > 4)
      err.gpa = "GPA must be 0–4";

    return err;
  };

  const submit = (e) => {
    e.preventDefault();

    const err = validate();
    setErrors(err);

    if (Object.keys(err).length > 0) return;

    addStudent({
      id: form.id,
      name: form.name,
      major: form.major,
      gpa: form.gpa,
      courses: form.courses.split(",")
    });

    setForm({ name: "", id: "", major: "", gpa: "", courses: "" });
    setSuccess(true);
  };

  return (
    <div>
      <form onSubmit={submit}>
        <input placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <p>{errors.name}</p>

        <input placeholder="ID"
          value={form.id}
          onChange={(e) => setForm({ ...form, id: e.target.value })}
        />
        <p>{errors.id}</p>

        <input placeholder="Major"
          value={form.major}
          onChange={(e) => setForm({ ...form, major: e.target.value })}
        />
        <p>{errors.major}</p>

        <input placeholder="GPA"
          value={form.gpa}
          onChange={(e) => setForm({ ...form, gpa: e.target.value })}
        />
        <p>{errors.gpa}</p>

        <input placeholder="Courses"
          value={form.courses}
          onChange={(e) => setForm({ ...form, courses: e.target.value })}
        />

        <button>Add Student</button>
      </form>

      {success && <p>Student added successfully ✅</p>}
    </div>
  );
}