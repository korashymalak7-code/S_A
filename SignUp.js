// Sign Up Form

let signUpForm = document.getElementById("registerForm");

signUpForm.addEventListener("submit", function (e) {
  e.preventDefault();
  
  let signName = document.getElementById("SignUpName").value;
  let signEmail = document.getElementById("SignUpEmail").value;
  let signPassword = document.getElementById("SignUpPassword").value;

  if (localStorage.getItem(signEmail)) {
    alert("User already exists. Please log in.");
  } else {
    localStorage.setItem("signEmail", signEmail);
    localStorage.setItem("signPassword", signPassword);
    alert("User registered successfully. Please log in.");
    signUpForm.reset();
    window.location.href = "Login.html";
  }
});
if (localStorage.getItem("loggedInUser") !== null) {
  document.getElementById("logIn").style.display = "none";
  document.getElementById("logOut").style.display = "block";
}

// Login Form

let SignInForm = document.getElementById("loginForm");

SignInForm.addEventListener("submit", function (e) {
  let loginEmail = document.getElementById("SignInEmail").value;
  let loginPassword = document.getElementById("SignInPassword").value;
  let storedEmail = localStorage.getItem("signEmail");
  let storedPassword = localStorage.getItem("signPassword");
  e.preventDefault();

  if (storedEmail === null) {
    alert("Email not found.");
  } else if (storedEmail === loginEmail && storedPassword === loginPassword) {
    localStorage.setItem("loggedInUser", loginEmail);
    alert("Login successful!");
    window.location.href = "index.html";
  } else {
    alert("Incorrect password.");
  }
});
