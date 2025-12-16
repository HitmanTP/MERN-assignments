document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let password = document.getElementById("password");
  let phone = document.getElementById("phone");

  let valid = true;

  if (name.value.trim() === "") {
    document.getElementById("nameError").textContent = "Please enter your name.";
    name.classList.add("is-invalid");
    valid = false;
  } else {
    document.getElementById("nameError").textContent = "";
    name.classList.add("is-valid");
  }

  if (!email.checkValidity()) {
    document.getElementById("emailError").textContent = "Please enter a valid email address.";
    email.classList.add("is-invalid");
    valid = false;
  } else {
    document.getElementById("emailError").textContent = "";
    email.classList.add("is-valid");
  }

  if (password.value.length < 6) {
    document.getElementById("passwordError").textContent =
      "Password must be at least 6 characters long.";
    password.classList.add("is-invalid");
    valid = false;
  } else {
    document.getElementById("passwordError").textContent = "";
    password.classList.add("is-valid");
  }

  let phoneRegex = /^[0-9]{10}$/;
  if (!phoneRegex.test(phone.value)) {
    document.getElementById("phoneError").textContent =
      "Please enter a valid phone number.";
    phone.classList.add("is-invalid");
    valid = false;
  } else {
    document.getElementById("phoneError").textContent = "";
    phone.classList.add("is-valid");
  }

  if (valid) {
    alert("Registration Successful");
    document.getElementById("registerForm").reset();
  }
});
