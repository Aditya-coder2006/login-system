// dashboard.js — protected dashboard logic and display

document.addEventListener('DOMContentLoaded', function(){
    protectRoute();
    renderDashboard();
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', doLogout);
});

function isLoggedIn(){
    // check sessionStorage first, then localStorage
    return sessionStorage.getItem('loggedIn') === 'true' || localStorage.getItem('loggedIn') === 'true';
}

function currentUser(){
    return sessionStorage.getItem('currentUser') || localStorage.getItem('currentUser') || localStorage.getItem('username');
}

function protectRoute(){
    if (!isLoggedIn()){
        // redirect unauthorized users to login
        window.location.href = 'index.html';
    }
}

function renderDashboard(){
    const user = currentUser();
    const fullname = localStorage.getItem('fullname') || '';
    const email = localStorage.getItem('email') || '';
    const username = localStorage.getItem('username') || user || '';
    const last = localStorage.getItem('previousLogin_' + username) || localStorage.getItem('lastLogin_' + username) || '';

    const welcome = document.getElementById('welcome');
    const fullEl = document.getElementById('fullname');
    const emailEl = document.getElementById('email');
    const userEl = document.getElementById('usernameDisplay');
    const currentTimeEl = document.getElementById('currentTime');
    const lastLoginEl = document.getElementById('lastLogin');

    if (welcome) welcome.textContent = 'Welcome, ' + (fullname || username);
    if (fullEl) fullEl.textContent = fullname;
    if (emailEl) emailEl.textContent = email;
    if (userEl) userEl.textContent = username;
    if (lastLoginEl) lastLoginEl.textContent = last ? new Date(last).toLocaleString() : 'First time login';

    // show live current time
    if (currentTimeEl){
        function update(){
            currentTimeEl.textContent = new Date().toLocaleString();
        }
        update();
        setInterval(update, 1000);
    }
}

function doLogout(){
    sessionStorage.removeItem('loggedIn');
    sessionStorage.removeItem('currentUser');
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}
