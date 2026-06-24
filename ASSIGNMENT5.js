function validateUsername() {
  var value = document.getElementById("username").value;
  var msg = document.getElementById("username-msg");
  var regex = /^[a-zA-Z0-9]{5,15}$/;

  if (value === "") {
    msg.textContent = "";
    msg.className = "msg";
  } else if (regex.test(value)) {
    msg.textContent = "Valid";
    msg.className = "msg valid";
  } else {
    msg.textContent = "Invalid";
    msg.className = "msg invalid";
  }
}

function validatePassword() {
  var value = document.getElementById("password").value;
  var msg = document.getElementById("password-msg");
  var regex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

  if (value === "") {
    msg.textContent = "";
    msg.className = "msg";
  } else if (regex.test(value)) {
    msg.textContent = "Valid";
    msg.className = "msg valid";
  } else {
    msg.textContent = "Invalid";
    msg.className = "msg invalid";
  }
}

function validatePhone() {
  var value = document.getElementById("phone").value;
  var msg = document.getElementById("phone-msg");
  var regex = /^(\+234|0)[0-9]{10}$/;

  if (value === "") {
    msg.textContent = "";
    msg.className = "msg";
  } else if (regex.test(value)) {
    msg.textContent = "Valid";
    msg.className = "msg valid";
  } else {
    msg.textContent = "Invalid";
    msg.className = "msg invalid";
  }
}

function submitForm() {
  var usernameOk = /^[a-zA-Z0-9]{5,15}$/.test(document.getElementById("username").value);
  var passwordOk = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/.test(document.getElementById("password").value);
  var phoneOk    = /^(\+234|0)[0-9]{10}$/.test(document.getElementById("phone").value);

  var submitMsg = document.getElementById("submit-msg");

  if (usernameOk && passwordOk && phoneOk) {
    submitMsg.textContent = "Registration successful!";
    submitMsg.className = "submit-msg success";
  } else {
    submitMsg.textContent = "Please fix the errors above before submitting.";
    submitMsg.className = "submit-msg error";
  }
}