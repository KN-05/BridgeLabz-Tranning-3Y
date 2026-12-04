import { useState } from "react";

function StudentList({ students, loading, onLoad, onAdd, onEdit, onDelete, onView }) {
  const [search, setSearch] = useState("");

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <button onClick={onLoad}>Load Students</button>{" "}
        <button onClick={onAdd}>Add Student</button>{" "}
        <input
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p>Loading...</p>}

      {!loading && filtered.length === 0 ? (
        <p>No students to show. Click "Load Students".</p>
      ) : (
        <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr><th>Name</th><th>Section</th><th>Marks</th><th>Grade</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.section}</td>
                <td>{s.marks}</td>
                <td>{s.grade}</td>
                <td>
                  <button onClick={() => onView(s)}>View</button>{" "}
                  <button onClick={() => onEdit(s)}>Edit</button>{" "}
                  <button onClick={() => onDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
