# Sugirthan J — Portfolio

Static portfolio website (HTML, CSS, JavaScript). No backend required.

## Structure

```
.
├── index.html
├── assets
│   ├── css/style.css
│   ├── js/script.js
│   ├── js/scroll-animations.js
│   ├── images/
│   └── documents/resume.pdf
├── .gitignore
└── README.md
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then visit http://localhost:8000

## Deploy on GitHub Pages

1. Push all files to a GitHub repository (`index.html` at the repository root).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. The site goes live at `https://<username>.github.io/<repository>/`.
