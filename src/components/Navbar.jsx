import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    navigate("/login");
  };

  return (
    <nav className="p-d-flex p-jc-between p-ai-center p-p-2 p-shadow-2 login-wrapper">
      <h1>Product App</h1>
      <div>
        <Link to="/" className="p-mr-6">Home</Link>
        {isAuthenticated && <Link to="/products" className="p-mr-3">Products</Link>}
        {isAuthenticated => (
          <button className="p-button p-button-danger" onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;