
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import { useAuth } from "../../store/Auth";

export const Navbar = () => {
  const {isloggedIn}=useAuth();
  return (
    <header className="header">
      <div className="logo">
        <span className="logo-icon">MUSKAN</span>
        <h2>MyWebsite<span>.</span></h2>
      </div>

      <nav className="navbar">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        {isloggedIn?(
            <NavLink to="/logout" className="login-btn">Logout</NavLink>
        ): (
         <>
          <NavLink to="/login" className="login-btn">Login </NavLink>
          <NavLink to="/register" className="register-btn">Register </NavLink>
         </>
        )}
      
     
        </nav>
    </header>
  );
};
