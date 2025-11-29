// SIMPLE FRONTEND LOGIN (username: admin | password: 12345)

document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("loginForm");
    const loginError = document.getElementById("loginError");
    const logoutBtn = document.getElementById("logoutBtn");

    // LOGIN HANDLER
    if (loginForm) {
        loginForm.addEventListener("submit", function(e) {
            e.preventDefault();

            let user = document.getElementById("username").value;
            let pass = document.getElementById("password").value;

            if (user === "polbo" && pass === "polbo12345") {
                localStorage.setItem("loggedIn", "true");
                window.location.href = "index.html";
            } else {
                loginError.textContent = "Invalid username or password!";
            }
        });
    }

    // LOGOUT HANDLER
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("loggedIn");
            alert("You have successfully logged out.");
            window.location.href = "login.html";
        });
    }

    // AUTH PROTECTION
    if (window.location.pathname.includes("index.html")) {
        if (!localStorage.getItem("loggedIn")) {
            window.location.href = "login.html";
        }
    }

});