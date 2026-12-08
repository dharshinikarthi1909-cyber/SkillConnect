// Get the Explore Skills button
const exploreButton = document.getElementById("exploreBtn");

// Add a click event
exploreButton.addEventListener("click", function() {
    alert("Welcome to SkillConnect! Start exploring new skills.");
});
// Login button
// Open Login Page
const loginButton = document.getElementById("loginBtn");

loginButton.addEventListener("click", function() {
    window.location.href = "login.html";
});

// Register button
// Open Registration Page
const registerButton = document.getElementById("registerBtn");

registerButton.addEventListener("click", function() {
    window.location.href = "register.html";
});