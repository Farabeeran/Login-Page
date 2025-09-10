const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const usernameError = document.getElementById("usernameError");
const passwordError = document.getElementById("passwordError");
const policyBox = document.getElementById("policyBox");
const togglePassword = document.getElementById("togglePassword");

const checks = {
  minLength: /.{8,}/,
  uppercase: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /[0-9]/,
  special: /[@$!%*?&]/
};

// Form submit
loginForm.addEventListener("submit", function (e) {
  e.preventDefault();
  let valid = true;

  if (usernameInput.value.trim() === "") {
    usernameError.style.display = "block";
    valid = false;
  } else {
    usernameError.style.display = "none";
  }

  if (passwordInput.value.trim() === "") {
    passwordError.style.display = "block";
    valid = false;
  } else {
    passwordError.style.display = "none";
  }

  if (valid) {
    Swal.fire({
      icon: 'success',
      title: 'Login Successful',
      text: `Welcome, ${usernameInput.value}!`,
      confirmButtonColor: '#2575fc'
    }).then(() => {
      loginForm.reset();
      policyBox.style.display = "none";
      document.querySelectorAll('.policy-item input').forEach(cb => cb.checked = false);
      document.querySelectorAll('.policy-item').forEach(item => item.classList.add('invalid') && item.classList.remove('valid'));
    });
  }
});

// Password policy
passwordInput.addEventListener("focus", () => policyBox.style.display = "block");
passwordInput.addEventListener("input", () => {
  let allValid = true;
  for (const [id, regex] of Object.entries(checks)) {
    const checkbox = document.getElementById(id);
    const item = checkbox.parentElement;
    if (regex.test(passwordInput.value)) {
      checkbox.checked = true;
      item.classList.remove("invalid");
      item.classList.add("valid");
    } else {
      checkbox.checked = false;
      item.classList.remove("valid");
      item.classList.add("invalid");
      allValid = false;
    }
  }
  policyBox.style.display = allValid ? "none" : "block";
});
passwordInput.addEventListener("blur", () => {
  if (!passwordInput.value) policyBox.style.display = "none";
});

// Professional toggle eye
togglePassword.addEventListener("click", () => {
  const type = passwordInput.type === "password" ? "text" : "password";
  passwordInput.type = type;
  togglePassword.textContent = type === "password" ? "visibility" : "visibility_off";
});
