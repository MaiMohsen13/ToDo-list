document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const msg = document.getElementById('loginMessage');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = '';

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!email || !password) {
      msg.textContent = 'Please fill in all fields.';
      return;
    }

    const users = getUsers();
    const user = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!user) {
      const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
      msg.textContent = exists ? 'Incorrect password.' : 'User not found. Please register first.';
      return;
    }

    setCurrentUser(user);
    window.location.href = 'home.html';
  });
});