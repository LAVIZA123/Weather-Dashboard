const loginForm = document.getElementById("loginForm");
const error = document.getElementById("error");

loginForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    try {

        const response = await fetch("users.json");
        const users = await response.json();

        const validUser = users.find(user =>
            user.username === username &&
            user.password === password
        );

        if (validUser) {

            window.location.href = "dashboard.html";

        } else {

            error.textContent = "❌ Invalid Username or Password";

        }

    } catch (err) {

        error.textContent = "Something went wrong.";

    }

});