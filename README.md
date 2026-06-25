# Login System (Frontend Demo)

A simple, beginner-friendly login/register frontend demo using only HTML, CSS and JavaScript with Local Storage. This project demonstrates common auth flows for learning purposes — it is intentionally client-side only and not secure for production.

## Features

- User registration (Local Storage)
- Login with "Remember Me" (sessionStorage vs localStorage)
- Protected dashboard (redirects to login if not authenticated)
- Forgot password page (demonstrates reading saved password — learning only)
- Show/Hide password toggles on forms
- Dark mode with saved preference
- Responsive modern UI with gradient background and cards
- Form validation (email format, password length, empty checks)
- Dashboard displays full name, username, email, current time, last login time

## Files

- `index.html` — Login page
- `register.html` — Registration page
- `forgot.html` — Forgot password / recover page
- `dashboard.html` — Protected user dashboard
- `script.js` — All JavaScript logic (login, register, theme, toggles)
- `dashboard.js` — Dashboard display + route protection
- `style.css` — Styles and dark theme

## Installation

No build tools required. To run locally:

1. Clone or download the repository.
2. Open the folder in your browser or a simple static server.

Example using Python's simple server (optional):

```powershell
# Windows PowerShell
cd "path\to\Login-System"
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Usage

1. Open `index.html` in your browser.
2. If you don't have an account, click "Create one" and register.
3. Log in using the registered credentials. Use "Remember Me" to persist login across sessions.
4. Visit the dashboard. If not logged in, you'll be redirected to the login page.
5. Use "Forgot?" on the login page to see the recover demo.

## Security Notice

This project stores passwords in Local Storage for learning/demo purposes only. Never store plain passwords in Local Storage in production. Use secure server-side authentication, hashing, and secure cookies for real applications.

## Screenshots

Add screenshots here by placing images in an `assets/` folder and referencing them.

## License

Public domain — use for learning and prototyping only.
