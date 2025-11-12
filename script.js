function showLogin() {
  document.getElementById("welcome").classList.add("hidden");
  document.getElementById("registerForm").classList.add("hidden");
  document.getElementById("app").classList.add("hidden");
  document.getElementById("loginForm").classList.remove("hidden");
}

function showRegister() {
  document.getElementById("loginForm").classList.add("hidden");
  document.getElementById("registerForm").classList.remove("hidden");
}

function register() {
  const user = document.getElementById("regUser").value;
  const pass = document.getElementById("regPass").value;

  if (user && pass) {
    localStorage.setItem("username", user);
    localStorage.setItem("password", pass);
    alert("Registration successful! Please log in.");
    showLogin();
  } else {
    alert("Please fill in all fields.");
  }
}

function login() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;
  const storedUser = localStorage.getItem("username");
  const storedPass = localStorage.getItem("password");

  if (user === storedUser && pass === storedPass) {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
    document.getElementById("username").textContent = user;
  } else {
    alert("Invalid username or password!");
  }
}
