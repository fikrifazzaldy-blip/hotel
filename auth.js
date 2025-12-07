const users = [
  { username: 'user1', password: '12345', role: 'user' },
  { username: 'admin1', password: 'admin', role: 'admin' }
];

document.getElementById('loginForm')?.addEventListener('submit', function (e) {
  e.preventDefault();

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const role = document.getElementById('role').value;

  const found = users.find(u => u.username === username && u.password === password && u.role === role);

  if (found) {
    localStorage.setItem('session', JSON.stringify({ username, role }));
    if (role === 'user') {
      window.location.href = 'dashboard-user.html';
    } else {
      window.location.href = 'dashboard-admin.html';
    }
  } else {
    alert('Login gagal, cek username/password yaa 😢');
  }
});

function logout() {
  localStorage.removeItem('session');
  window.location.href = 'login.html';
}
