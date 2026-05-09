import React, { useEffect, useState } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";

function Students() {
  const [students, setStudents] = useState([]);

  const load = async () => {
    const res = await api.get("/students/");
    setStudents(res.data);
  };

  useEffect(() => { load(); }, []);

  const del = async (id) => {
    await api.delete(`/students/${id}/`);
    load();
  };
 return (
    <div className="container mt-4">
      <h2>Students</h2>
      <Link className="btn btn-success mb-2" to="/add">Add</Link>

      <table className="table table-bordered">
        <thead>
          <tr><th>ID</th><th>Name</th><th>Class</th><th>Age</th><th>Action</th></tr>
        </thead>
        <tbody>
          {students.map((s)=> (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.class_name}</td>
              <td>{s.age}</td>
              <td>
                <button className="btn btn-danger btn-sm" onClick={()=>del(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Students;