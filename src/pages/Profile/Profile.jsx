import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile } from '../../features/user/userSlice';
import './Profile.scss';

// La page profil : elle demande la fiche du client à l'API, puis affiche son nom.
// Les comptes et le bouton Edit Name arriveront dans des marches suivantes.
export default function Profile() {
  const dispatch = useDispatch();
  const { firstName, lastName } = useSelector((state) => state.user);

  // Quand la page s'affiche, demander la fiche du client avec fetchProfile
  useEffect(() => {
    const promise = dispatch(fetchProfile());

    return () => {
      // Quand la page disparaît, on ignore la réponse si elle n'est pas encore arrivée
      promise.abort();
    };
  }, [dispatch]);

  return (
    <main className="main bg-dark">
      <div className="profile-header">
        <h1>
          Welcome back
          <br />
          {firstName && `${firstName} ${lastName}!`}
        </h1>
      </div>
    </main>
  );
}
