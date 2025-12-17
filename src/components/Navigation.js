import { NavLink } from "react-router-dom";

export default function Navigation() {
  return (
    <nav className="navbar navbar-expand navbar-light bg-light">
      <div className="container">
        <ul className="navbar-nav">
          <li className="nav-item">
            <NavLink className="nav-link" to="/">
              Ingatlanok
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink className="nav-link" to="/admin">
              Admin
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
