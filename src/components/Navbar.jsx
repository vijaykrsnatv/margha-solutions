import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">Margha Solutions</div>

            <div className="nav-links">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>

                <div className="dropdown">
                    <span className="dropdown-title">Services ▾</span>

                    <div className="dropdown-menu">
                        <NavLink to="/corporate">Corporate</NavLink>
                        <NavLink to="/candidates">Candidates</NavLink>
                    </div>
                </div>

                <NavLink to="/contact">Contact</NavLink>
            </div>
        </nav>
    );
}

export default Navbar;
