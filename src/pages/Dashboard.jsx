import React, { useEffect, useState } from "react";
import api from "../api/api";

function Dashboard() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    api.get("/students/").then((res) => setStudents(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Dashboard</h2>

      <div className="row">
        <div className="col-md-4">
          <div className="card p-3 bg-primary text-white">
            <h5>Total Students</h5>
            <h2>{students.length}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 bg-success text-white">
            <h5>Attendance</h5>
            <h2>UI Module</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 bg-warning text-white">
            <h5>Fees</h5>
            <h2>UI Module</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;