function login() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  if (email && password) {
    alert("Login Successful!");
    localStorage.setItem("loggedIn", true);
    window.location.href = "index.html";
  } else {
    alert("Please enter both email and password.");
  }
}
function signup() {
  let name = document.getElementById("signupName").value;
  let email = document.getElementById("signupEmail").value;
  let password = document.getElementById("signupPassword").value;
  if (name && email && password) {
    alert("Signup Successful!");
    window.location.href = "index.html";
  } else {
    alert("Please fill in all fields.");
  }
}
function resetPassword() {
  let email = document.getElementById("resetEmail").value;
  if (email) {
    alert("Reset link sent to " + email);
    window.location.href = "index.html";
  } else {
    alert("Please enter your email.");
  }
}
