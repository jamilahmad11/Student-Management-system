import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const login = () => {
    if (email && pass) {
      localStorage.setItem("user", "admin");
      nav("/dashboard");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <input className="form-control mb-2" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} />
      <input className="form-control mb-2" placeholder="Password" type="password" onChange={(e)=>setPass(e.target.value)} />
      <button className="btn btn-primary" onClick={login}>Login</button>
    </div>
  );
}

export default Login;