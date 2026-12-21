# UnderwoodFamilyNet

Source for https://evermore.underwoo.io — a Hugo site using the [Blowfish](https://github.com/nunocoracao/blowfish) theme (git submodule in `themes/blowfish`).

    git clone --recurse-submodules git@github.com:underwoo/UnderwoodFamilyNet.git
    hugo server            # preview at http://localhost:1313
    hugo --gc --minify     # build into public/

Pushing to `main` deploys to GitHub Pages via `.github/workflows/pages.yml`. The custom domain is `static/CNAME`.
Pages are added one at a time and reviewed before they are published.
