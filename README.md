# Dhivya Dharshini — Portfolio Website

A responsive personal portfolio made with HTML, CSS and JavaScript. No build tools are required.

## Files
- `index.html` — portfolio content and sections
- `style.css` — responsive styling and themes
- `script.js` — navigation, theme, animations and contact form
- `Code.gs` — optional Google Apps Script backend; paste this into Apps Script, not GitHub Pages
- `resume.pdf` — optional; add your own resume file
- `photo.jpg` — optional; add your own profile photo

## Run locally
1. Keep the files in one folder.
2. Open the folder in VS Code.
3. Open `index.html` with Live Server, or open it directly in a browser.

## Personal details to update
Search `index.html` for the highlighted `[Add ...]` placeholders and replace them only with your actual details:
- CGPA
- Internship organization, dates, responsibilities and skills
- Certification dates and issuers
- Coding profile counts/ratings and links
- GitHub and LinkedIn profile URLs

Do not publish private contact details or sensitive personal information. For your profile photo, replace the placeholder inside `.photo` with:
`<img src="photo.jpg" alt="Dhivya Dharshini">`

Add your resume as `resume.pdf` if you want the Download Resume link to work.

## Contact form: local demo mode
By default, `GOOGLE_SCRIPT_URL` in `script.js` is empty. In this mode, submissions are saved only in the visitor's own browser LocalStorage. They are **not** sent to you and cannot be viewed from another device.

## Optional Google Sheets setup
1. Create a Google Sheet and keep its sharing setting restricted/private.
2. Open **Extensions → Apps Script**.
3. Replace the sample script with the full contents of `Code.gs`, then save.
4. Choose **Deploy → New deployment → Web app**.
5. Set **Execute as: Me**. To accept messages from visitors who are not signed into your Google account, set access to **Anyone**. Review Google's deployment warning and only proceed if you understand that the endpoint is public.
6. Deploy and copy the Web App URL ending in `/exec`.
7. In `script.js`, replace the empty value with your URL:
   `const GOOGLE_SCRIPT_URL = "YOUR_WEB_APP_URL";`
8. Submit a test message and check the private Google Sheet.

The browser uses `no-cors`, so the page cannot verify whether Google accepted the message. It sends only once to avoid accidental duplicate rows. Always check the Sheet. A public endpoint can receive spam; this simple example has basic validation but is not a full anti-spam system.

## Privacy and security
- There is no frontend admin login. A password stored in JavaScript or HTML is visible to every visitor and is not secure.
- `Code.gs` intentionally contains no `doGet()` function, so the website does not provide a public endpoint for reading all contact submissions.
- Read submissions by signing into the Google account that owns the Sheet. Keep the Sheet private.
- Do not put passwords, API keys, tokens or other secrets in frontend files or in a public repository.
- Do not commit private data or credentials to GitHub.

## Publish with GitHub Pages
1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `script.js` and `README.md`.
3. Add `resume.pdf` and `photo.jpg` only if you want them public.
4. Do **not** upload `Code.gs` to a public repository if you prefer to keep your backend implementation private.
5. Open **Settings → Pages**.
6. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
7. Wait for GitHub Pages to publish the site.

Before sharing the portfolio, replace all placeholder links and details and test it on a phone and computer.
