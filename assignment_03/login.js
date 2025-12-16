document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let email = document.getElementById("loginEmail");
  let password = document.getElementById("loginPassword");

  let emailError = document.getElementById("loginEmailError");
  let passwordError = document.getElementById("loginPasswordError");

  let valid = true;

  // Email regex (must contain @ and domain)
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // EMAIL VALIDATION
  if (!emailPattern.test(email.value.trim())) {
    emailError.textContent = "Please enter a valid email address.";
    email.classList.add("is-invalid");
    email.classList.remove("is-valid");
    valid = false;
  } else {
    emailError.textContent = "";
    email.classList.remove("is-invalid");
    email.classList.add("is-valid");
  }

  // PASSWORD VALIDATION
  if (password.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters long.";
    password.classList.add("is-invalid");
    password.classList.remove("is-valid");
    valid = false;
  } else {
    passwordError.textContent = "";
    password.classList.remove("is-invalid");
    password.classList.add("is-valid");
  }

  if (valid) {
    alert("Login Successful");
    document.getElementById("loginForm").reset();
    email.classList.remove("is-valid");
    password.classList.remove("is-valid");
  }
});
