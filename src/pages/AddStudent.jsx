import React, { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function AddStudent() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    class_name: "",
    age: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/students/", form);
    navigate("/students");
  };

  return (
    <div className="container mt-4">
      <h2>Add Student</h2>
      <form onSubmit={submit}>
        <input name="name" className="form-control mb-2" placeholder="Name" onChange={handleChange} />
        <input name="class_name" className="form-control mb-2" placeholder="Class" onChange={handleChange} />
        <input name="age" className="form-control mb-2" placeholder="Age" onChange={handleChange} />
        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  );
}

export default AddStudent;