# Mbewe Construction — static website

Plain HTML/CSS/JS. No build step needed.

## Host on GitHub Pages
1. Create a repo and upload everything in this folder (keep the `assets` folder and `.nojekyll`).
2. Repo → Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save.
3. Site goes live at `https://<username>.github.io/<repo>/`.

Custom domain (mbeweconstruction.co.zw): add it under Settings → Pages, and add a `CNAME` file containing the domain.
Note: the 404 page uses root-absolute paths, so it works best on a custom domain or a `<username>.github.io` repo.
