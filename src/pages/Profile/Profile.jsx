import { useSelector } from 'react-redux';
import './Profile.scss';

// La page profil : elle affiche le nom du client, que le Header a déjà demandé à l'API.
// Les comptes et le bouton Edit Name arriveront dans des marches suivantes.
export default function Profile() {
  const { firstName, lastName } = useSelector((state) => state.user);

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
