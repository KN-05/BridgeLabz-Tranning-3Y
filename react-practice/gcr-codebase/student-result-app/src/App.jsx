import { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list"); // "list" | "form" | "details"
  const [loading, setLoading] = useState(false);

  const handleLoad = async () => {
    setLoading(true);
    try {
      setStudents(await getStudents());
    } catch (err) {
      alert("Could not load students. Is JSON Server running on port 3001?");
    }
    setLoading(false);
  };

  const handleAddClick = () => {
    setSelectedStudent(null);
    setMode("form");
  };

  const handleEditClick = (student) => {
    setSelectedStudent(student);
    setMode("form");
  };

  const handleViewClick = (student) => {
    setSelectedStudent(student);
    setMode("details");
  };

  const handleSubmit = async (data) => {
    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, data);
        alert("Student updated! Click 'Load Students' to refresh.");
      } else {
        await addStudent(data);
        alert("Student added! Click 'Load Students' to refresh.");
      }
      setMode("list");
      setSelectedStudent(null);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this student?")) return;
    try {
      await deleteStudent(id);
      alert("Student deleted! Click 'Load Students' to refresh.");
    } catch (err) {
      alert(err.message);
    }
  };

  const backToList = () => {
    setMode("list");
    setSelectedStudent(null);
  };

  return (
    <div style={{ maxWidth: 800, margin: "30px auto", fontFamily: "sans-serif" }}>
      <h1>Student Result Management System</h1>

      {mode === "list" && (
        <StudentList
          students={students}
          loading={loading}
          onLoad={handleLoad}
          onAdd={handleAddClick}
          onEdit={handleEditClick}
          onDelete={handleDelete}
          onView={handleViewClick}
        />
      )}

      {mode === "form" && (
        <StudentForm
          student={selectedStudent}
          onSubmit={handleSubmit}
          onCancel={backToList}
        />
      )}

      {mode === "details" && (
        <StudentDetails student={selectedStudent} onBack={backToList} />
      )}
    </div>
  );
}

export default App;
