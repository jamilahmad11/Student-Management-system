import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="bg-dark text-white p-3" style={{ width: "250px", minHeight: "100vh" }}>
      <h4>🎓 FYP Panel</h4>
      <hr />

      <Link className="text-white d-block mb-2" to="/dashboard">Dashboard</Link>
      <Link className="text-white d-block mb-2" to="/students">Students</Link>
      <Link className="text-white d-block mb-2" to="/attendance">Attendance</Link>
      <Link className="text-white d-block mb-2" to="/fees">Fees</Link>
      <Link className="text-white d-block mb-2" to="/results">Results</Link>
    </div>
  );
}

export default Sidebar;