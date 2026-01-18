const email = document.querySelector("#email");
console.log(email);
const password = document.querySelector("#password");
console.log(password);
const confirmPassword = document.querySelector("#confirmpass");
console.log(confirmPassword);
const emailNotify = document.querySelector("#email-notify");
const passwordNotify = document.querySelector("#password-notify");
const cfPasswordNotify = document.querySelector("#cfpassword-notify");

function handleError(condition, input, notify, label) {
  if (condition) {
    notify.className = "form-text text-danger";
    notify.textContent = "Incorrect information";
    input.style.borderColor = "red";
    label.style.color = "red";
  } else {
    notify.className = "form-text d-none";
    input.style.borderColor = "green";
    label.style.color = "green";
  }
}

const signUpBtn = document.querySelector("#sign-up-btn");
signUpBtn.addEventListener("click", (e) => {
  e.preventDefault();
  console.log("abc");

  const account = {
    email: email.value,
    password: password.value,
  };

  localStorage.setItem("account", JSON.stringify(account));

  const regexEmail = /^\S+@\S+\.\S+$/;
  handleError(
    !regexEmail.test(email.value),
    email,
    emailNotify,
    email.previousElementSibling
  );
  const regexPassword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,15}$/;
  handleError(
    !regexPassword.test(password.value),
    password,
    passwordNotify,
    password.parentElement.previousElementSibling
  );
  handleError(
    password.value != confirmPassword.value,
    confirmPassword,
    cfPasswordNotify,
    confirmPassword.parentElement.previousElementSibling
  );
  localStorage.setItem("page", "signUp");
  window.location.href = "./signin.html";
});
