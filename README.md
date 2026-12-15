# CareTime – Healthcare Reminder System

A beginner-friendly front-end project built with HTML, CSS and JavaScript.

## Features
- Dashboard summary
- Add and remove medicine reminders
- Add and remove doctor appointments
- Daily health habit checklist
- Browser-local profile
- Browser notification permission and scheduled reminder checks
- Responsive layout for desktop and mobile
- Data saved with localStorage

## Run the project
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. For best results, use VS Code with the Live Server extension and open the project folder.
4. Add sample reminders and allow browser notifications if you want to test alerts.

## Important limitations
- This is a front-end demonstration. It has no server, user authentication, cloud database or multi-device sync.
- Data stays in the browser's localStorage. Clearing browser data may remove it.
- Notification checks run while the page is open. Browser/OS settings may prevent notifications.
- It is not a medical device and does not provide medical advice. Confirm medicine instructions with a qualified healthcare professional.

## Publish the website (GitHub Pages)
1. Create/sign in to a GitHub account and create a public repository, e.g. `caretime-health-reminder`.
2. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository root.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. After GitHub Pages publishes the site, copy the URL shown there (usually `https://YOUR-USERNAME.github.io/caretime-health-reminder/`).
6. Replace the website-link placeholder in your presentation with your actual published URL.

## Suggested project structure
- index.html – page structure and forms
- style.css – layout, colours and responsive styling
- script.js – navigation, reminder logic, notifications and localStorage
