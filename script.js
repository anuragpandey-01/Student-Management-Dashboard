function validateForm() {
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const error = document.getElementById("error-message");

  error.textContent = "";

  // Name check
  if (name === "") {
    error.textContent = "Name is required.";
    return false;
  }

  // Email check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    error.textContent = "Please enter a valid email address.";
    return false;
  }

  // Password check
  if (password.length < 6) {
    error.textContent = "Password must be at least 6 characters.";
    return false;
  }

  // Confirm password check
  if (password !== confirmPassword) {
    error.textContent = "Passwords do not match.";
    return false;
  }

  // Success
  alert("Form submitted successfully!");
  return true;
}
