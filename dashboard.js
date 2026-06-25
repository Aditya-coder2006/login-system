let fullname =
localStorage.getItem("fullname");

let email =
localStorage.getItem("email");

document.getElementById("welcome")
.innerHTML =
"Welcome " + fullname;

document.getElementById("email")
.innerHTML =
"Email : " + email;

function logout(){

    localStorage.removeItem(
        "loggedIn"
    );

    window.location.href =
    "index.html";
}