# How to edit Tuhid’s portfolio

**Open the folder with package.json in VS Code. All your edits go in content/.** Save a change, rebuild, then open dist/index.html. Your published site changes only when you upload the build.

## Find the right file

| Change | Inside content/ |
| --- | --- |
| Name, headline, intro, about text, availability, domain | profile.json |
| GitHub, LinkedIn, public email, WhatsApp, Kaggle | social.json |
| Education, experience, mentorship and certificates | background.json |
| CV summary, selected project slugs and skills | cv.json |
| Technology groups | skills.json |
| Services and which ones appear | services.json |
| Six phases, status and descriptions | journey.json |
| Photo, CV and favicon | personal/ |
| Cards, links, case studies and images | projects/ |
| Optional preview examples | sample-ideas.json |

For JSON, keep double quotes around text. Use true and false without quotes. Put commas **between** fields. If VS Code shows a red underline, correct it before building.

## Try a small edit first

Open [AI Ad Maker](content/projects/04-generative-ai/ai-ad-maker/project.json). Find the existing "demo" value. Paste the real public app URL inside its quotes. Keep the "github" URL for the source repository. Leave either value empty to hide its button. Use an https:// link that other people can open.

## Add a project

1. Copy **content/projects/_project-template**. Keep the original for next time.
2. Paste the copy inside the appropriate phase folder. Rename it to a unique name such as **my-research-agent**. Use lowercase English letters, numbers and hyphens. A leading underscore hides a folder.
3. Edit **project.json** inside the copy. Replace the title, description and technologies. Add your links. Change "published" to true when ready.
4. Set "order" to a number. Lower numbers come first across all six phases. Existing projects use 10, 20, 30 and so on. Set "featured" to true to appear on the homepage. The first three published featured projects in order appear there. To replace a featured card, unfeature one or give the new card a lower number.
5. Replace **cover.webp** with a real WebP image in landscape format, ideally 1280 × 720. Do not just rename a JPG. You can also leave the default or remove it. The site then uses its built-in illustration. For the original eight projects, the matching default covers keep the original scalable artwork.
6. Save and rebuild. Check Explore All Projects. The project folder name becomes its link, for example index.html?project=my-research-agent.

No manual registration, HTML editing or new imports are needed. The same project data feeds cards, previews, cases, category totals, search, technology filters and Ask Tuhid.

## Case studies and images

- Edit caseStudy.workflow to change the steps. Under caseStudy.sections, use a heading as each key and the paragraph as its value. Use [] for no steps, {} for no sections. You can omit caseStudy entirely.
- Optionally add case-study.txt in the same folder as project.json for an extra paragraph.
- Put screenshots in screenshots/. Use simple filenames such as 01-input.jpg and 02-output.png. PNG, JPEG, WebP, GIF and AVIF are supported. Images appear in filename order.
- For Computer Vision, put two filenames in caseStudy.before and caseStudy.after to enable the existing comparison slider. Use filenames only. The other screenshots appear below.
- Leave .gitkeep alone. It allows Git to keep an empty folder.

## Move, hide or delete

Move the **whole project folder** to another phase to change its category. Keep the same folder name to preserve its link. Do not change the six parent folder names or their order in journey.json.

Set "published" to false to hide a project. To delete, back it up and remove its folder. Rebuild afterward. A hidden project is omitted from the production build. A public source repository still exposes any files committed to it. Keep private material outside the project.

## Personal details

- Replace personal/portrait.jpg with a JPEG using the same name. To refresh the CV after changing your details, edit content/cv.json and run `node tools/cv.mjs` from the project root with Microsoft Edge installed. This replaces content/personal/cv.pdf using your profile, education, experience and project links. Check the PDF before rebuilding. You can also supply your own PDF instead or remove it to hide Download CV. Only put public information in these files.
- Add a public email in social.json to enable email actions. Use international digits only for WhatsApp. Blank fields hide those links.
- In background.json, copy the existing mentorship entry into the appropriate array and edit it. Optional fields include start, end, description, skills, credential (URL) and image (filename inside personal/). Empty arrays are hidden.
- Keep demoMode false for normal publishing. Setting it true includes the original 24 sample ideas, clearly labeled.

## Rebuild and publish

In VS Code choose **Terminal → New Terminal**. Run these commands from the project root. On Windows, use npm.cmd if PowerShell blocks npm.

1. On a fresh download, extract the source ZIP first. Install Node.js 24, then run `npm.cmd ci` once.
2. After editing, run `npm.cmd run build`. Wait for the project count. The build replaces dist/ completely. Keep originals in content/.
3. Open dist/index.html in your browser or run `npm.cmd run dev` and follow its local link. Stop the preview with Ctrl+C before rebuilding.
4. In InfinityFree, back up htdocs. Upload **the contents of dist/** directly into htdocs, including assets. Alternatively select the items inside dist and compress them together, then use Upload & Unzip. The result should be htdocs/index.html. Do not upload the source ZIP.
5. Remove obsolete public files from earlier uploads after checking your backup. In particular, old screenshots or CVs may still be accessible by their URLs. Press Ctrl+F5 and check your site and a case study.
6. Follow the GitHub instructions below to publish a separate Pages update.

The earlier standalone editor exports the previous format. Keep content/ as your source of truth for this version.


## Add a card using Auto Video Creator as an example

Auto Video Creator is already included. Open `content/projects/04-generative-ai/auto-video-creator/project.json` to see a complete example. For your next project, use a new folder name.

1. Open the editable project in VS Code. Copy the whole `content/projects/_project-template` folder into the one phase that best fits the project. Auto Video Creator belongs in `04-generative-ai` because it drafts scripts for videos.
2. Rename the copy to a unique name with lowercase letters and hyphens. The example uses `auto-video-creator`. Keep this name stable because it is part of the case study link.
3. Open the copy's `project.json`. Fill in the title, description and technologies. Use double quotes for text. Keep the commas between fields. For this example the GitHub link is `https://github.com/TuhidKhan/auto-video-creator` and the demo is `https://auto-video-creator.onrender.com`. Use `""` for a missing link.
4. Fill in the case study workflow and sections. Replace `cover.webp` with your own WebP or keep the template artwork. Put optional screenshots in `screenshots/`.
5. Set `"published": true` to include the card in the build. Use `"featured": true` to highlight it. Auto Video Creator uses `false` and order `200`. Smaller order numbers come first. Save with Ctrl+S.
6. In the VS Code terminal, from the folder containing package.json with dependencies already installed, run `npm.cmd run build`. Open `dist/index.html` and check the phase, search, case study and links. No HTML edits or manual registration are needed.
7. When you decide to publish, back up the old site first. In InfinityFree File Manager open `/htdocs`. Upload the contents of the newly built `dist` folder with index.html directly in htdocs. For the supplied upload ZIP use **Upload & Unzip** in htdocs. After future edits rebuild and make a fresh ZIP of the contents of dist. Never upload the editable project ZIP.

## GitHub Pages publication

Use the existing TuhidKhan/portfolio checkout on main. Do not initialize another Git repository. Keep docs/ for generated Pages output only. It is rebuilt from scratch.

1. Before editing, start with a clean working tree and run `git pull --ff-only origin main`. Stop if it reports a conflict.
2. For example, edit content/projects/04-generative-ai/auto-video-creator/project.json to change its demo link or description. Use the card example above for a new project.
3. Run `npm.cmd run pages` to build both dist/ for InfinityFree and docs/ for GitHub Pages. Run `npm.cmd run test:pages` to check /portfolio/ in local Edge and `npm.cmd test` for dist. Stop on any failure.
4. Review `git status --short`. For a content-only change run `git add -- content docs`. Check `git diff --cached --stat` and the staged changes in VS Code. Everything committed is public, including unpublished project files. Exclude credentials, private drafts and unrelated files.
5. Run `git commit -m "Update portfolio projects"` and then `git push origin main`. Never force push. If rejected, reconcile the remote changes first.
6. One time only, in GitHub Settings → Pages select Deploy from a branch, main and /docs, then Save. After deployment open https://tuhidkhan.github.io/portfolio/ and check Explore All Projects and the edited card. Later pushes with updated docs trigger a new deployment. InfinityFree remains separate.

## Hosted project links

Each card still reads demo and github from its own project.json. The eleven mentorship URLs open named views of the same Data Studio deployment. Keep the ?project= value when copying links. For example, https://tuhidkhan-data-studio.streamlit.app/?project=healthcare-costs opens the insurance model. The Streamlit code lives in the mentorship repository, at app.py on main. The three new vision demos use studio.py in their respective repositories.

For new artwork replace cover.webp with a 1600 × 900 WebP, then describe the subject briefly in coverAlt. Leave the bottom right clear for Preview. Always open the hosted view before setting demo. Empty strings hide missing links.
