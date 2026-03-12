const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const loginDialog = document.getElementById('login-dialog');
const registerDialog = document.getElementById('register-dialog');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const closeLogin = document.getElementById('close-login');
const closeRegister = document.getElementById('close-register');

function openDialog(d) { d.showModal(); }
function closeDialog(d) { d.close(); }

if (loginBtn) loginBtn.addEventListener('click', () => openDialog(loginDialog));
if (registerBtn) registerBtn.addEventListener('click', () => openDialog(registerDialog));
if (closeLogin) closeLogin.addEventListener('click', () => closeDialog(loginDialog));
if (closeRegister) closeRegister.addEventListener('click', () => closeDialog(registerDialog));

if (loginForm) {
  loginForm.addEventListener('submit', async e => {
    e.preventDefault();
    const form = new FormData(loginForm);
    const email = form.get('email');
    const password = form.get('password');
    const res = await fetch('/api/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    const data = await res.json();
    if (data.ok) {
      closeDialog(loginDialog);
      alert('Успешен вход');
    } else {
      alert(data.error || 'Грешка при вход');
    }
  });
}

if (registerForm) {
  registerForm.addEventListener('submit', async e => {
    e.preventDefault();
    const form = new FormData(registerForm);
    const name = form.get('name');
    const email = form.get('email');
    const password = form.get('password');
    const res = await fetch('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, email, password }) });
    const data = await res.json();
    if (data.ok) {
      closeDialog(registerDialog);
      alert('Успешна регистрация');
    } else {
      alert(data.error || 'Грешка при регистрация');
    }
  });
}
