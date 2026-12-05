# QuizNest — Online Quiz Portal

A responsive, browser-based Online Quiz Portal built for the **Web Development PBL Capstone Project**. It uses plain HTML5, CSS3 and JavaScript, with a JSON question bank and browser storage. There is no build step, framework or paid service required.

## Project information

- **Project:** Online Quiz Portal
- **Course:** Web Development (`DCSE0152`)
- **Team:** C7
- **Faculty:** Ms. Akansha Bansal
- **SDG:** SDG 4 — Quality Education
- **Technology:** HTML5, CSS3, JavaScript, JSON, `localStorage`, `sessionStorage`

## Features implemented

### Student portal
- Create an account and sign in.
- Choose from HTML & CSS, JavaScript, C Programming and Computer Fundamentals.
- Take a timed multiple-choice quiz.
- Questions and answer choices are shuffled for each attempt.
- Move between questions using Previous and Next; an answer is required before moving forward.
- Submit manually or be submitted automatically when the timer reaches zero.
- View marks, percentage, feedback and a question-by-question answer review with explanations.
- View previous attempts and average scores in the history page.
- Responsive layout for desktop, tablet and mobile screens.

### Teacher studio
- Create a topic.
- Add, edit and remove questions.
- Set four answer options and select the correct answer.
- Add an explanation shown during answer review.

## Files

| File | Purpose |
|---|---|
| `index.html` | Main page and stylesheet/script references |
| `style.css` | Responsive layout, visual design and accessibility-focused styling |
| `app.js` | Registration/login, navigation, quiz logic, timer, scoring, history and teacher tools |
| `questions.json` | Editable question bank grouped by topic |

## Run the website on your computer

The site loads `questions.json` using `fetch()`. Run it through a local web server rather than opening `index.html` directly with a `file://` URL.

**Option A — Visual Studio Code Live Server**

1. Extract the project ZIP.
2. Open the `online-quiz-portal` folder in Visual Studio Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and select **Open with Live Server**.
5. The portal will open in your browser.

**Option B — Python local server**

Open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy free using GitHub Pages

1. Sign in to GitHub and create a new repository, for example `online-quiz-portal`.
2. Keep the repository public if you are using GitHub Free for a public Pages site.
3. Upload **the contents of this folder** (`index.html`, `style.css`, `app.js`, `questions.json`, and `README.md`) to the repository's root. Do not upload only the ZIP file.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then save.
7. Wait for GitHub Pages to publish the site. The live address will be shown in the Pages settings, normally in the form `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.
8. Open the published link and test registration, a quiz, results and history. Add the repository link and live website link to the Appendix section of the PBL report.

When you update the code, commit or upload the changed files to the same branch. GitHub Pages will publish the update.

## Demo use

There are no pre-created accounts. Use **Create free account** to register. Select **Student** for the learner interface or **Teacher** to open Teacher Studio. For a classroom demonstration, create one teacher account and one separate student account using different email addresses.

## Important prototype limitations

This is a front-end PBL prototype, not a production authentication system. User profiles, quiz attempts and teacher question-bank changes are stored in the browser that is currently being used. They do not synchronise between devices or between different students. The prototype stores demo passwords in browser `localStorage` without server-side hashing, so do not use real or reused passwords or sensitive personal data. The Teacher role is selectable during local registration and is not protected by a server-side permission system. A production deployment would need a backend, a database, secure password hashing, server-side role checks and additional security testing.

## Report alignment

The implementation follows the modules and workflow described in the PBL final report:

- **Module 1:** semantic HTML structure, shared CSS styling and responsive page layouts.
- **Module 2:** JavaScript question objects, sequential quiz navigation, selected-answer state and progress display.
- **Module 3:** registration/login validation, a JSON question bank, browser storage for user data and attempts, and a teacher question-management interface.
- **Module 4:** per-topic countdown timer, automatic/manual submission, accurate answer checking, percentage feedback and answer review.
- **Module 5:** responsive styling and static deployment suitable for GitHub Pages.

The supplied question bank contains sample questions for demonstrating the working portal. Teachers can edit it through Teacher Studio in the current browser, or developers can edit `questions.json` directly before deployment.

## Screenshots for the PBL report

The `screenshots/` folder contains example captures of the homepage, registration, login, student dashboard, quiz screen, result/review screen, teacher studio and mobile homepage. `screenshots/SCREENSHOT_GUIDE.md` maps each image to the relevant report module.
