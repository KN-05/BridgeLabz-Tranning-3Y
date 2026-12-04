import { useState } from "react";

function StudentForm({ student, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    student || { name: "", section: "", marks: "", grade: "" }
  );
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const marks = Number(form.marks);
    if (!form.name.trim() || !form.section.trim() || !form.grade.trim()) {
      setError("All fields are required.");
      return;
    }
    if (form.marks === "" || isNaN(marks) || marks < 0 || marks > 100) {
      setError("Marks must be a number between 0 and 100.");
      return;
    }
    setError("");
    onSubmit({ ...form, marks });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{student ? "Edit Student" : "Add Student"}</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <p><input name="name" placeholder="Name" value={form.name} onChange={handleChange} /></p>
      <p><input name="section" placeholder="Section" value={form.section} onChange={handleChange} /></p>
      <p><input name="marks" placeholder="Marks" value={form.marks} onChange={handleChange} /></p>
      <p><input name="grade" placeholder="Grade" value={form.grade} onChange={handleChange} /></p>
      <button type="submit">{student ? "Save Changes" : "Add Student"}</button>{" "}
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
}

export default StudentForm;
