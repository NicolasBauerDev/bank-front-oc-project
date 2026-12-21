import { useEffect } from 'react';
import { Link, NavLink } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import logo from '../../assets/img/argentBankLogo.png';
import { logoutUser } from '../../features/auth/authSlice';
import { fetchProfile } from '../../features/user/userSlice';
import './Header.scss';

export default function Header() {
  const token = useSelector((state) => state.auth.token);
  const firstName = useSelector((state) => state.user.firstName);
  const dispatch = useDispatch();

  // Avec un token, le Header demande la fiche du client pour afficher le prénom
  useEffect(() => {
    if (!token) return;
    const promise = dispatch(fetchProfile());
    // Si l'API refuse le token (401), déconnecter le client avec logoutUser
    promise.unwrap().catch((error) => {
      if (error.status === 401) {
        dispatch(logoutUser());
      }
    });
    return () => {
      // Au Sign Out, on ignore la réponse si elle n'est pas encore arrivée
      promise.abort();
    };
  }, [dispatch, token]);

  function handleLogout() {
    dispatch(logoutUser());
  }

  return (
    <header>
      <nav className="main-nav">
        <NavLink className="nav-link main-nav-logo" to="/">
          <img className="main-nav-logo-image" src={logo} alt="Argent Bank Logo" />
          <h1 className="sr-only">Argent Bank</h1>
        </NavLink>
        <div>
          {token ? (
            <>
              <Link className="nav-link main-nav-item" to="/profile">
                <i className="fa fa-user-circle"></i>
                {firstName}
              </Link>
              <Link className="nav-link main-nav-item" to="/" onClick={handleLogout}>
                <i className="fa fa-sign-out"></i>
                Sign Out
              </Link>
            </>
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
