# Tuhid Khan · AI engineering portfolio

Start with [HOW-TO-EDIT.md](HOW-TO-EDIT.md). All editable information and project media live in **content/**.

- **content/** holds the profile, links, skills, services, background, learning journey, and individual projects.
- **src/** holds the original React UI, stylesheet and HTML shell.
- **tools/** discovers projects and builds the single-page website.
- **dist/** is generated during the build. Upload its contents to the website root.

Use Node.js 24. Run `npm ci` once, then `npm run build` after editing or `npm run dev` for a local preview. Browser checks use `npm test` after building and require Microsoft Edge or BROWSER=chrome.

The earlier content files and exported site are replaced by this build. Do not mix files from different versions.

GitHub Pages uses main and /docs. Run `npm run pages` and `npm run test:pages`. See HOW-TO-EDIT.md before publishing.
