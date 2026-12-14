import { NavLink } from "react-router";
import logo from "../../assets/img/argentBankLogo.png";
import "./Header.scss";
export default function Header() {
  return (
    <header>
      <nav className="main-nav">
        <NavLink className="nav-link main-nav-logo" to="/">
          <img
            className="main-nav-logo-image"
            src={logo}
            alt="Argent Bank Logo"
          />
          <h1 className="sr-only">Argent Bank</h1>
        </NavLink>
        <div>
          <NavLink className="nav-link main-nav-item" to="/login">
            <i className="fa fa-user-circle"></i>
            Sign In
          </NavLink>
        </div>
      </nav>
    </header>
  );
}
