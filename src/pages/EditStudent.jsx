import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useParams, useNavigate } from "react-router-dom";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", class_name: "", age: "" });

  useEffect(() => {
    api.get(`/students/${id}/`).then((res) => setForm(res.data));
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const update = async (e) => {
    e.preventDefault();
    await api.put(`/students/${id}/`, form);
    navigate("/students");
  };

  return (
    <div className="container mt-4">
      <h2>Edit Student</h2>
      <form onSubmit={update}>
        <input name="name" value={form.name || ""} onChange={handleChange} className="form-control mb-2" />
        <input name="class_name" value={form.class_name || ""} onChange={handleChange} className="form-control mb-2" />
        <input name="age" value={form.age || ""} onChange={handleChange} className="form-control mb-2" />
        <button className="btn btn-success">Update</button>
      </form>
    </div>
  );
}

export default EditStudent;