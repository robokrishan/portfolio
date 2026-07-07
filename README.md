# Harit Krishan Portfolio

Static portfolio website for Harit Krishan.

## Structure

- `index.html` — main landing page
- `styles.css` — global styles
- `script.js` — mobile navigation and footer year
- `assets/profile-placeholder.svg` — replace with a professional headshot
- `assets/project-placeholder.svg` — reusable placeholder for project images
- `pages/` — detailed project and experience pages

## Replacing the profile photo

1. Add your real professional photo to `assets/`, for example:
   - `assets/harit-profile.jpg`
2. In `index.html`, replace:

```html
<img class="profile-photo" src="assets/profile-placeholder.svg" alt="Professional headshot placeholder for Harit Krishan" />
```

with:

```html
<img class="profile-photo" src="assets/harit-profile.jpg" alt="Professional headshot of Harit Krishan" />
```

## Replacing project placeholders

Each detail page currently uses:

```html
<img src="../assets/project-placeholder.svg" ... />
```

Replace those with real screenshots, photos, architecture diagrams, result plots, or prototype images.

## Deploy

Unzip/copy these files into your Git repository, then run:

```bash
git add .
git commit -m "Expand portfolio with detail pages and image placeholders"
git push
```
