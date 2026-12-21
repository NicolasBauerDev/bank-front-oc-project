const API_URL = 'http://localhost:3001/api/v1';

async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/user/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error('Password is invalid or the user does not exist');
  }
  const data = await response.json();
  return data.body.token;
}

// Demande à l'API le profil de l'utilisateur connecté.
/* En cas de succès, renvoie data.body : { email, firstName, lastName, id, createdAt, updatedAt }
    En cas d'erreur, renvoie une exception avec un message et un status HTTP (401 ou 500) */
async function getUserProfile(token) {
  const response = await fetch(`${API_URL}/user/profile`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    const error = new Error('Failed to fetch user profile');
    error.status = response.status;
    throw error;
  }
  const data = await response.json();
  return data.body;
}

export { loginUser, getUserProfile };
