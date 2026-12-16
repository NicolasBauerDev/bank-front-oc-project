import { Link, NavLink } from "react-router";
import { useSelector } from "react-redux";
import logo from "../../assets/img/argentBankLogo.png";
import "./Header.scss";
export default function Header() {
  const token = useSelector((state) => state.auth.token);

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
          {token ? (
            <Link className="nav-link main-nav-item" to="/">
              <i className="fa fa-sign-out"></i>
              Sign Out
            </Link>
          ) : (
            <Link className="nav-link main-nav-item" to="/login">
              <i className="fa fa-user-circle"></i>
              Sign In
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
