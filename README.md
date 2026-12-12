# SITE 1101 Portfolio

A personal portfolio website for SITE 1101: Principles of Information Systems. The visual direction is **Field Notes**: a warm paper background, near-black text, a deep green accent, and serif headings.

This portfolio presents Deniz Naghizade’s education, skills, interests, projects, volunteering, future goals, and interactive Islands game.

## Pages

- `index.html` is the complete portfolio: Home, About, Projects, Islands, and Footer.
- `about.html` redirects to the About section for compatibility with existing links.
- `projects.html` redirects to the Projects section for compatibility with existing links.

## Folders

- `css/styles.css` holds the palette, layout, and animation for the complete portfolio.
- `js/main.js` handles navigation, project dialogs, the photo lightbox, and the Islands game.
- `images/` holds the profile, project, and portfolio artwork.

## View the site on your computer

Open `index.html` in a browser, or from this folder run:

```powershell
python -m http.server 8765
```

Then visit `http://localhost:8765`.

## GitHub Pages

The site uses relative links (`css/styles.css`, `about.html`), so it can be published from the root of a GitHub repository.
