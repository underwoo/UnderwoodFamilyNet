# UnderwoodFamilyNet

Source for https://evermore.underwoo.io — a Hugo site using the [Blowfish](https://github.com/nunocoracao/blowfish) theme (git submodule in `themes/blowfish`).

    git clone --recurse-submodules git@github.com:underwoo/UnderwoodFamilyNet.git
    hugo server            # preview at http://localhost:1313
    hugo --gc --minify     # build into public/

Pushing to `main` deploys to GitHub Pages via `.github/workflows/pages.yml`. The custom domain is `static/CNAME`.
Pages are added one at a time and reviewed before they are published.

## The Fake Book (songs)
Each song is a folder in `content/songs/<name>/` with an `index.md`; any PDF or MIDI dropped in the same folder becomes a button on the song page.
New song: `hugo new content songs/my-song/index.md`.

Front matter: `title`, `artist`, `tabbed_by` (shown as "Tabbed by …"), `categories`, optional `notes`, optional `listen` (list of `label`/`url` pairs, shown as "Listen" buttons; delete the ones you do not want, or replace a search link with a direct video URL).

Put chords above lyrics inside a ```` ```chords ```` block. Mark sections Ultimate-Guitar style on their own line:
`[Intro]`, `[Verse 1]`, `[Chorus]`, `[Bridge]`, `[Outro]`. Chord-only lines are coloured and can be transposed or hidden.
ASCII guitar tab goes in a ```` ```tab ```` block (shown verbatim, not transposed).
