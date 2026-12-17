# Ahmad Ibrahim — Portfolio

Static, zero-dependency personal portfolio built for GitHub Pages and GitHub Student Developer Pack custom domains.

## Local Preview
```bash
python -m http.server 8080
```
Open `http://localhost:8080`.

## Deploying to GitHub Pages + Student Custom Domain
1. Push this folder to a GitHub repository (e.g., `Ahmadibrahim241.github.io` or `portfolio`).
2. In GitHub **Settings -> Pages**, select the `main` branch and `/ (root)` folder.
3. Add a `CNAME` file in the root containing your GitHub Student Pack domain (e.g., `ahmadibrahim.me` or `ahmadibrahim.dev`) and point your DNS `A` / `CNAME` records to GitHub Pages.
4. Enable **Enforce HTTPS**.
