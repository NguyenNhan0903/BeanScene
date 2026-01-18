const page = localStorage.getItem("page");

if (page == "signUp") {
  Toastify({
    text: "Registration successful",
    duration: 3000,
    destination: "https://github.com/apvarun/toastify-js",
    newWindow: true,
    close: true,
    gravity: "top", // `top` or `bottom`
    position: "right", // `left`, `center` or `right`
    stopOnFocus: true, // Prevents dismissing of toast on hover
    style: {
      background: "linear-gradient(to right, #00b09b, #96c93d)",
    },
    onClick: function () {}, // Callback after click
  }).showToast();

  localStorage.removeItem("page");
}
const btnSubmit = document.querySelector("#btn-submit");
const emailSignIn = document.querySelector("#email");
const passwordSignIn = document.querySelector("#password");
btnSubmit.addEventListener("click", (e) => {
  e.preventDefault();
  const account = JSON.parse(localStorage.getItem("account"));

  if (
    account.email == emailSignIn.value &&
    account.password == passwordSignIn.value
  ) {
    window.location.href = "../index.html";
  } else {
    Toastify({
      text: "Login failed",
      duration: 3000, //mili second
      destination: "https://github.com/apvarun/toastify-js",
      newWindow: true,
      close: true,
      gravity: "top", // `top` or `bottom`
      position: "right", // `left`, `center` or `right`
      stopOnFocus: true, // Prevents dismissing of toast on hover
      style: {
        background: "linear-gradient(to right, #b00000ff, #c93d3dff)",
      },
      onClick: function () {}, // Callback after click
    }).showToast();
  }
  console.log(account);
});
