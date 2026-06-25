function login(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    let message =
    document.getElementById("message");

    let savedUsername =
    localStorage.getItem("username");

    let savedPassword =
    localStorage.getItem("password");

    if(username === "" || password === ""){
        message.innerHTML =
        "Please fill all fields";
        return;
    }

    if(
        username === savedUsername &&
        password === savedPassword
    ){

        localStorage.setItem(
            "loggedIn",
            "true"
        );

        message.innerHTML =
        "Login Successful";

        setTimeout(function(){
            window.location.href =
            "dashboard.html";
        },1000);

    }
    else{
        message.innerHTML =
        "Invalid Username or Password";
    }
}
function register(){

    let fullname =
    document.getElementById("fullname").value;

    let username =
    document.getElementById("regUsername").value;

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("regPassword").value;

    let confirmPassword =
    document.getElementById("confirmPassword").value;

    let message =
    document.getElementById("registerMessage");

    if(
        fullname === "" ||
        username === "" ||
        email === "" ||
        password === "" ||
        confirmPassword === ""
    ){
        message.innerHTML = "Please fill all fields";
        return;
    }

    if(password !== confirmPassword){
        message.innerHTML = "Passwords do not match";
        return;
    }

    localStorage.setItem("fullname", fullname);
    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);

    message.innerHTML =
    "Registration Successful";

}