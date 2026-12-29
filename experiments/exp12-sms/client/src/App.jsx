import { useEffect, useState } from "react";

const emptyForm = { name: "", age: "", course: "" };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  async function loadStudents() {
    const res = await fetch("/api/students");
    setStudents(await res.json());
  }

  useEffect(() => {
    loadStudents().catch(() => setError("Could not load students"));
  }, []);

  async function saveStudent(e) {
    e.preventDefault();
    setError("");

    const res = await fetch(
      editingId ? `/api/students/${editingId}` : "/api/students",
      {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }
    );

    if (!res.ok) {
      const data = await res.json();
      setError(data.message);
      return;
    }

    setForm(emptyForm);
    setEditingId(null);
    loadStudents();
  }

  function startEdit(student) {
    setEditingId(student._id);
    setForm({ name: student.name, age: student.age, course: student.course });
  }

  async function deleteStudent(id) {
    const res = await fetch(`/api/students/${id}`, { method: "DELETE" });
    if (!res.ok) {
      setError("Delete failed");
      return;
    }
    loadStudents();
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 20 }}>
      <h1>Student Management System</h1>

      <form onSubmit={saveStudent}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
          required
        />
        <input
          placeholder="Course"
          value={form.course}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
          required
        />
        <button type="submit">{editingId ? "Update" : "Add"} student</button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>
            Cancel
          </button>
        )}
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <table border="1" cellPadding="8" style={{ marginTop: 16, borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s._id}>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.course}</td>
              <td>
                <button onClick={() => startEdit(s)}>Edit</button>{" "}
                <button onClick={() => deleteStudent(s._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
