document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');
  const msg = document.getElementById('registerMessage');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.textContent = '';

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;

    if (!firstName || !lastName || !email || !password) {
      msg.textContent = 'All fields are required.';
      return;
    }

    const users = getUsers();
    if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
      msg.textContent = 'This email is already registered.';
      return;
    }

    const newUser = { firstName, lastName, email: email.toLowerCase(), password };
    users.push(newUser);
    saveUsers(users);

    setCurrentUser(newUser);
    window.location.href = 'home.html';
  });
});
