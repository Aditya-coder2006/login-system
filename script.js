/*
    script.js — login/register handlers and helpers
    Uses Local Storage (and sessionStorage when appropriate) only.
*/

document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    wirePasswordToggles();
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    if (loginBtn) loginBtn.addEventListener('click', handleLogin);
    if (registerBtn) registerBtn.addEventListener('click', handleRegister);
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) logoutBtn.addEventListener('click', logoutFromHeader);
    const recoverBtn = document.getElementById('recoverBtn');
    if (recoverBtn) recoverBtn.addEventListener('click', handleRecover);
});

// Helper: trim and get value
function val(id){
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
}

function handleLogin(e){
    const username = val('username');
    const password = val('password');
    const message = document.getElementById('message');
    const savedUsername = localStorage.getItem('username');
    const savedPassword = localStorage.getItem('password');
    const remember = document.getElementById('rememberMe') ? document.getElementById('rememberMe').checked : false;

    message.textContent = '';

    if (!username || !password){
        message.textContent = 'Please fill all fields.';
        return;
    }

    if (username !== savedUsername || password !== savedPassword){
        message.textContent = 'Invalid username or password.';
        return;
    }

    // Successful login — set storage depending on Remember Me
    const now = new Date().toISOString();
    // store previous last login separately so dashboard can show when the user last visited
    const prev = localStorage.getItem('lastLogin_' + username) || '';
    localStorage.setItem('previousLogin_' + username, prev);
    // update last login to now
    localStorage.setItem('lastLogin_' + username, now);

    if (remember){
        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('currentUser', username);
    } else {
        sessionStorage.setItem('loggedIn', 'true');
        sessionStorage.setItem('currentUser', username);
    }

    // optionally show a brief success message
    message.textContent = 'Login successful — redirecting...';

    setTimeout(function(){ window.location.href = 'dashboard.html'; }, 800);
}

function handleRegister(e){
    const fullname = val('fullname');
    const username = val('regUsername');
    const email = val('email');
    const password = val('regPassword');
    const confirmPassword = val('confirmPassword');
    const message = document.getElementById('registerMessage');

    message.textContent = '';

    if (!fullname || !username || !email || !password || !confirmPassword){
        message.textContent = 'Please fill all fields.';
        return;
    }

    if (!validateEmail(email)){
        message.textContent = 'Please enter a valid email address.';
        return;
    }

    if (password.length < 6){
        message.textContent = 'Password must be at least 6 characters.';
        return;
    }

    if (password !== confirmPassword){
        message.textContent = 'Passwords do not match.';
        return;
    }

    // Save to localStorage (simple demo)
    localStorage.setItem('fullname', fullname);
    localStorage.setItem('username', username);
    localStorage.setItem('email', email);
    localStorage.setItem('password', password);

    message.textContent = 'Registration successful. You can now log in.';
}

// Forgot password handler (learning/demo only)
function handleRecover(e){
    const username = val('recoverUsername');
    const output = document.getElementById('recoverResult');
    if (!username){
        output.textContent = 'Please enter a username.';
        return;
    }
    const saved = localStorage.getItem('username');
    const savedPassword = localStorage.getItem('password');
    if (username === saved){
        output.textContent = 'Password for ' + username + ': ' + savedPassword + ' (for learning/demo only)';
    } else {
        output.textContent = 'Username not found.';
    }
}

function logoutFromHeader(){
    sessionStorage.removeItem('loggedIn');
    sessionStorage.removeItem('currentUser');
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Simple email validation
function validateEmail(email){
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Wire up eye toggles
function wirePasswordToggles(){
    const buttons = document.querySelectorAll('button.eye');
    buttons.forEach(btn => {
        btn.addEventListener('click', function(){
            const targetId = btn.getAttribute('data-target');
            const input = document.getElementById(targetId);
            if (!input) return;
            if (input.type === 'password'){
                input.type = 'text';
                btn.classList.add('visible');
            } else {
                input.type = 'password';
                btn.classList.remove('visible');
            }
        });
    });
}

// Theme (dark mode) handling — stores `theme` in localStorage
function initTheme(){
    const stored = localStorage.getItem('theme') || 'light';
    applyTheme(stored);
    const toggles = document.querySelectorAll('#themeToggle, #themeToggleHeader');
    toggles.forEach(t => {
        t.checked = stored === 'dark';
        t.addEventListener('change', function(){
            const mode = t.checked ? 'dark' : 'light';
            applyTheme(mode);
            localStorage.setItem('theme', mode);
        });
    });
}

function applyTheme(mode){
    if (mode === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
}
