$(document).ready(function () {
  $('#loginForm').on('submit', function (e) {
    e.preventDefault();
    const user = $('#username').val();
    const pass = $('#password').val();
    const terms = $('#termsCheck').is(':checked');

    if (terms && user && pass) {
      alert("Login Successful!");
      // Optionally, redirect: window.location.href = "home.html";
    } else {
      alert("Please fill all fields and accept Terms & Conditions.");
    }
  });
});
