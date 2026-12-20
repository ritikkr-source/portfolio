# Ritik Kumar portfolio

A static portfolio site with a brutalist design: oversized condensed type, concrete grey, black and orange blocks, diagonal and stepped section edges, and a scrolling marquee. No build step and no dependencies.

## Run locally

Open `index.html` in a browser, or in VS Code use the Live Server extension (right-click `index.html`, then "Open with Live Server").

## Structure

```
index.html     page content
css/style.css  all styles
js/main.js     profile links, skills index, scroll effects, contact form
```

## Edit your details

- **Links and email:** change the `PROFILE` object at the top of `js/main.js`. Every link on the page follows it. An empty value shows "Link coming soon".
- **Skills:** edit the `CATS` array in `js/main.js`. An item written as `["Name", "learning"]` gets a "learning" tag.
- **Text and sections:** edit `index.html`.
- **Colors:** change the variables in `:root` at the top of `css/style.css`.

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `portfolio`.
2. In a terminal inside this folder:
   ```
   git init
   git add .
   git commit -m "Add portfolio"
   git branch -M main
   git remote add origin https://github.com/ritikkr-source/portfolio.git
   git push -u origin main
   ```
3. On GitHub open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. The site goes live at `https://ritikkr-source.github.io/portfolio/` after a minute or two.

## Contact form

The form has no server behind it. On submit it checks the fields, copies the message to the visitor's clipboard and tells them to email it. To receive messages directly, point the form at a form service such as Formspree or Web3Forms and replace the submit handler in `js/main.js` with a `fetch` call to that service.

## Fonts

Archivo and IBM Plex Mono load from Google Fonts, so the page needs an internet connection to show them exactly.
