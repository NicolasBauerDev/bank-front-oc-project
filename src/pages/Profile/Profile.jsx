import { useSelector } from 'react-redux';
import Account from '../../components/Account/Account';
import ACCOUNTS from '../../data/accounts';
import './Profile.scss';

// La page profil : le nom du client, que le Header a déjà demandé à l'API, puis ses comptes.
// Le bouton Edit Name arrivera dans une marche suivante.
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
      <h2 className="sr-only">Accounts</h2>
      {ACCOUNTS.map((account) => (
        <Account
          title={account.title}
          amount={account.amount}
          description={account.description}
          key={account.id}
        />
      ))}
    </main>
  );
}
