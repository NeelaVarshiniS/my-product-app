import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { useRef } from "react";

const Login = ({ setIsAuthenticated }) => {
  const [username, setUsername] = useState("mor_2314");
  const [password, setPassword] = useState("83r5^_");
  const toast = useRef(null);
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!username || !password) {
      toast.current.show({ severity: "warn", summary: "Validation", detail: "Username and password required" });
      return;
    }

    try {
      const res = await axios.post("https://fakestoreapi.com/auth/login", {
        username,
        password
      });
      localStorage.setItem("token", res.data.token);
      setIsAuthenticated(true);
      toast.current.show({ severity: "success", summary: "Success", detail: "Logged in!" });
      navigate("/products");
    } catch (err) {
      toast.current.show({ severity: "error", summary: "Error", detail: "Invalid credentials" });
    }
  };

  return (
    <div className="p-d-flex p-jc-center p-ai-center p-flex-column login-wrapper" style={{ marginTop: "50px" }}>
      <Toast ref={toast} />
      <h2>Login</h2>
      <InputText value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" className="p-mb-3" />
      <Password value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="p-mb-3" />
      <Button label="Login" onClick={handleLogin} className="p-button-success custom-login-button" />
    </div>
  );
};

export default Login;