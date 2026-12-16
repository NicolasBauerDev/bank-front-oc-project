import './Profile.scss';

// Page temporaire : sert de destination à la redirection après le login (marche 4c).
// La vraie page profil (prénom, comptes, Edit Name) arrivera avec la branche feat/profile.
export default function Profile() {
  return (
    <main className="main bg-dark">
      <div className="profile-header">
        <h1>Welcome back</h1>
      </div>
    </main>
  );
}
