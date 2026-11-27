# Launchpad: Placement and Internship Portal

A simple, good-looking portal where students can find jobs and internships, check whether they are eligible, and apply. Built with plain **HTML, CSS and JavaScript** as a Full Stack Development mini project at Dayananda Sagar University.

| Login | Dashboard | Profile |
|---|---|---|
| ![Login page](docs/screenshots/login.png) | ![Dashboard](docs/screenshots/dashboard.png) | ![Profile page](docs/screenshots/profile.png) |

## Features

- **Login and sign-up.** Create an account, log in, and log out. The dashboard and profile are locked until you log in.
- **Dashboard.** Greeting, quick counts (open now, applied, closing within 5 days), and all openings as cards.
- **Search and filter.** Search by role, company, skill or city, and filter by Jobs or Internships.
- **Details popup.** Description, skills, eligibility (minimum CGPA and branches) and the deadline.
- **Apply form with validation.** Checks name, email, 10-digit phone, CGPA and branch, then checks eligibility before saving.
- **Profile page.** Edit your name, phone, CGPA and branch. These fill the application form automatically.
- **My applications.** See what you applied to, and withdraw if needed. Each student has their own list.
- **Responsive.** Works on phones and computers.

## Run it on localhost

You need **one** of the options below. Then open **http://localhost:3000** in your browser.

### Option 1: Node.js (recommended)

1. Install [Node.js](https://nodejs.org) (version 16 or newer).
2. Open a terminal in this folder and run:

   ```bash
   npm start
   ```

   (or `node server.js`). There is nothing to install, because the server uses no packages.

To use another port: `PORT=8080 npm start` on Mac/Linux, or `set PORT=8080 && npm start` on Windows Command Prompt.

### Option 2: Python

If you have Python 3 instead:

```bash
python -m http.server 3000 --directory public
```

(On some systems the command is `python3` or `py`.)

### Option 3: Just open the file

Double-click `public/login.html`. It works without a server too. (The data saved by the site is kept separately for `localhost` and for opened files, so use one way consistently.)

## How to use

1. Open the site and choose **Create an account**. Use any email and a password of at least 6 characters.
2. You land on the **dashboard**. Search or filter the openings and click **View details**.
3. Click **Profile** in the top bar and fill in your phone, CGPA and branch. Press **Save changes**.
4. Go back to the dashboard, open an opening and click **Apply now**. The form is already filled in from your profile.
5. Check **My applications** on the dashboard. You can withdraw an application there.

## Project structure

```
launchpad-placement-portal/
├── public/                 the website
│   ├── login.html          login and sign-up page
│   ├── index.html          main dashboard
│   ├── profile.html        profile page
│   ├── auth.js             login helpers shared by all pages
│   ├── script.js           dashboard logic (search, filter, apply, validation)
│   └── style.css           all styling
├── docs/screenshots/       images used in this README
├── server.js               tiny local web server (no packages needed)
├── package.json            lets you run the project with "npm start"
├── LICENSE
└── README.md
```

## Notes

- **This is a front-end demo.** Accounts, profiles and applications are saved in your browser's `localStorage`. They stay on your computer and are not shared with anyone. Passwords are stored as plain text in the browser, so **do not use a real password**. A real portal would check logins on a server.
- The companies and openings are made-up sample data. You can edit them at the top of `public/script.js`.
- The fonts load from Google Fonts. Offline, the site falls back to your system fonts.

## Ideas for the future

- A real back end (for example Node.js with a database) so applications are stored centrally
- A recruiter view for posting openings and updating application status
- Resume upload and email notifications
- Saving openings to review later

## Putting this project on GitHub

```bash
git init
git add .
git commit -m "Launchpad placement and internship portal"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/launchpad-placement-portal.git
git push -u origin main
```

Create the empty repository on github.com first, then replace `YOUR-USERNAME` with your GitHub username. Also replace `Your Name` in the `LICENSE` file.
