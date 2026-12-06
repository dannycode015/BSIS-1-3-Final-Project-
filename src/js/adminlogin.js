$(document).ready(function() {
$("#loginForm").on("submit", function (e) {
    e.preventDefault();
    

    const email = $("#email").val();
    const password = $("#password").val();
    const message = $("#message");

    if (email === "" && password === "") {
        message.html("Please put something in the fields");
        message.css("color", "red");
    }

    else if (email === "costalesdanny@gmail.com" && password === "passwordngani") {
       localStorage.setItem("isAdminLoggedIn", "true");
        window.location.href = "admin.html";
    }

    else {
        message.html("Invalid email or Password");
        message.css("color", "red");
    }
});

$("#togglePassword").on("click", function () {
    const passwordInput = $("#password");
    const type = passwordInput.attr("type") === "password" ? "text" : "password";
    passwordInput.attr("type", type);

    $(this).toggleClass("fa-eye fa-eye-slash");
});
});