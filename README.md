# Tuhid Khan · Portfolio

Open this folder in VS Code. Open **index.html** in Chrome to preview. Edit one of the files below, save with Ctrl+S and refresh Chrome. There is no build step for everyday content or CSS changes.

## Where to edit

| What you want to change | File |
| --- | --- |
| Name, job title, headline, bio, LinkedIn, GitHub, email or CV | [profile.js](assets/js/profile.js) |
| Project cards, screenshots, case studies and demo links | [projects.js](assets/js/projects.js) |
| Journey, services and technology groups | [sections.js](assets/js/sections.js) |
| Portrait and screenshots | [images](assets/images/) |
| Colors, spacing, fonts and responsive layout | [style.css](assets/css/style.css) |

## Example — add a demo link

Open **assets/js/projects.js**, press Ctrl+F and find AI Ad Maker. Change the empty demo field to your real public URL. Keep the quotation marks and comma.

    github: "https://github.com/TuhidKhan/ai-ad-maker",
    demo: "https://your-app.example.com",

Leave demo empty if the app is not online. Never publish passwords, tokens or local development addresses.

## Add a card

1. In projects.js copy one complete project, from the opening brace to the closing brace and comma. Include its nested sections.
2. Paste it inside the list immediately before the final closing square bracket.
3. Give it a unique slug like my-research-tool. Replace the title, summary, tags, GitHub URL, demo URL, steps and case study text. Clear fields that do not apply.
4. Set phase to 1 for Analytics, 2 for Machine Learning, 3 for Computer Vision, 4 for Generative AI, 5 for Agents or 6 for Automation. Set verified to true for work ready to publish. Only the first three featured projects appear on the home page.
5. For a screenshot, put the image in assets/images and set image to "assets/images/my-research-tool.jpg". Leave image empty to use an illustration.
6. Save, refresh and open Explore All Projects. Share the case study using index.html?project=my-research-tool. Every project uses the same page.

## InfinityFree

For a first upload, extract the website ZIP inside htdocs. The root should contain index.html, assets/, robots.txt, sitemap.xml and the optional .htaccess. Check the home page and open one case study. The included Apache rules redirect the original eight project URLs when supported. Previously uploaded HTML files may remain on the server. Keep a backup before removing any old files.

For a text or link edit, upload just the changed JS file into htdocs/assets/js. For a new screenshot also upload the image into htdocs/assets/images. Refresh with Ctrl+F5. Adding projects works immediately. Run npm run build for an updated sitemap and upload it to htdocs when adding or removing projects.

## GitHub

After checking the website, open Source Control in VS Code. Stage the changed files, enter a short description, commit, then sync. This saves the source on GitHub. InfinityFree needs its own upload.

## Developer notes

The app runs from index.html and assets. The production script assets/js/site.js is generated. Edit React components in src only for changes to layout or behavior. Home.tsx controls the home sections. ProjectCards.tsx controls cards and previews. Explorer.tsx controls search. CaseStudy.tsx displays all case studies. Assistant.tsx handles the local FAQ. Artwork.tsx draws the illustrations. shared.tsx contains navigation and common helpers. main.tsx selects the view.

On a fresh clone use Node 24, npm ci and npm run build to compile component changes. Run npm test with Edge installed for the eight-project regression checks. The tests use the original project names and counts. npm run dev starts the local preview. A normal content edit reads directly from the JS files. Do not edit the generated dist folder. VS Code hides compiled files, dependencies and dist to keep the sidebar simple.

Sample ideas are in assets/js/samples.js. Keep demoMode false for publishing. Homepage search metadata lives in index.html. Update it and robots.txt if your domain or identity changes. Project URLs share the homepage social preview on crawlers that do not execute JavaScript.
