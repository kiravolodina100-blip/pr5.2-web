const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');

let login = localStorage.getItem('nameParametr');

function toggleModalAuth() {
  modalAuth.classList.toggle('is-open');
  loginInput.style.borderColor = '';
  passwordInput.style.borderColor = '';

  if (modalAuth.classList.contains('is-open')) {
    disableScroll();
  } else {
    enableScroll();
  }
}

function authorized() {
  console.log('Авторизовано');

  userName.textContent = login;
  userName.style.display = 'inline';

  buttonAuth.style.display = 'none';
  buttonOut.style.display = 'block';

  buttonOut.addEventListener('click', logOut);
}

function logOut() {
  login = null;
  localStorage.removeItem('nameParametr');

  buttonAuth.style.display = '';
  userName.style.display = '';
  buttonOut.style.display = '';
  userName.textContent = '';

  buttonOut.removeEventListener('click', logOut);

  checkAuth();
}

function notAuthorized() {
  console.log('Не авторизовано');

  function logIn(event) {
    event.preventDefault();

    if (loginInput.value.trim() && passwordInput.value.trim()) {
      login = loginInput.value.trim();

      localStorage.setItem('nameParametr', login);

      toggleModalAuth();

      buttonAuth.removeEventListener('click', toggleModalAuth);
      closeAuth.removeEventListener('click', toggleModalAuth);
      logInForm.removeEventListener('submit', logIn);

      logInForm.reset();

      checkAuth();
    } else {
      if (!loginInput.value.trim()) {
        loginInput.style.borderColor = 'red';
        loginInput.value = '';
      } else {
        loginInput.style.borderColor = '';
      }

      if (!passwordInput.value.trim()) {
        passwordInput.style.borderColor = 'red';
        passwordInput.value = '';
      } else {
        passwordInput.style.borderColor = '';
      }
    }
  }

  buttonAuth.addEventListener('click', toggleModalAuth);
  closeAuth.addEventListener('click', toggleModalAuth);
  logInForm.addEventListener('submit', logIn);
}

modalAuth.addEventListener('click', function (event) {
  if (event.target.classList.contains('is-open')) {
    toggleModalAuth();
  }
});

function checkAuth() {
  if (login) {
    authorized();
  } else {
    notAuthorized();
  }
}

checkAuth();