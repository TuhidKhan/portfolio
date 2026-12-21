# Tuhid Khan · AI engineering portfolio

## Start here

To view the finished website, extract the production ZIP and open index.html. Keep the assets folder, fonts, styles, scripts and other pages beside it. No installation is needed for hosting.

## Publish on InfinityFree

1. Open Hosting Accounts and select tuhidkhan.42web.io. Open File Manager and enter the site's htdocs folder.
2. Save a backup of any existing website. Upload the **contents** of the extracted production ZIP. You should see htdocs/index.html, htdocs/site.js and htdocs/assets/tuhid.jpg. Do not upload the source ZIP or put the files inside another dist folder.
3. If the host shows a default index.php or index2.html, back up the default page before renaming it. The optional .htaccess file only sets the error page. If custom directives are disabled, leave it out.
4. Open https://tuhidkhan.42web.io/ and test Projects, a case study, the LinkedIn link and a refresh. Check that HTTPS works before sharing. If DNS is still updating, try again later.

## Personal information checklist

- Confirm name, title, portrait, LinkedIn, GitHub and availability in data.mjs.
- Add a public email, WhatsApp (country code and digits only) or Kaggle URL only if you want to publish them. Email enables a copy button and a form that opens the visitor’s mail app. No message is sent automatically.
- Optional CV: place a PDF in assets and set cv to "assets/Tuhid-Khan.pdf". Replace assets/tuhid.jpg to change the photo, or update portrait. Only put public files in assets.
- Review phase statuses and the mentorship description when starting AI Agents. The first three statuses are unset. Edit history for education, employment or certifications. Entries support organization, role, start, end, description, skills, image and credential.
- Confirm each project description and add any public demo links. Current artwork illustrates the workflow. No accuracy or client claims have been added.

## Edit and rebuild

Use Node 24 and npm. Extract the source ZIP, open a terminal in the directory containing package.json and run:

    npm ci
    npm run build
    npm run dev

The build checks TypeScript and uses esbuild to bundle React. Vite preview serves the generated dist folder locally. Rebuild after edits and refresh. To run the local browser checks with Edge installed, run node test.mjs after building. Tests assume the original portfolio data. Set BROWSER to chrome for Chrome.

- **data.mjs** holds the profile, services, phases, technology groups and project data. Each record lists the repository slug, title, phase number, overview, comma-separated tools, problem, pipe-separated workflow, implementation and limitations. The first three are featured by default. To customize a record, add an override after the verified map and before projects is exported, for example:

      Object.assign(verified[0], { featured: true, image: "assets/ad-maker.webp" })
      verified[0].sections["What I learned"] = "Replace with your own reflection."

  Add only real files. Use a unique lowercase slug without spaces and check the repository link. For a standalone project set github to an empty string. Optional fields include demo, image, before and after. Provide both comparison images with matching dimensions for a vision case study. Any named section with text appears in order. Examples include model comparison, train/test split, source grounding, human approval, error handling and evaluation. Use empty strings for missing items. The project list, counts, filters, FAQ and sitemap update at build time.
- **Preview samples** by setting demoMode to true in data.mjs and running npm run build. Open preview/index.html. This adds 24 labeled concepts and example services. Set demoMode back to false and rebuild dist before publishing. Use a fresh build directory when removing pages so old files cannot be uploaded.
- **app.tsx** contains the page components, illustrations, search, dialogs and local FAQ. **style.css** contains the theme variables, breakpoints and motion settings. **build.mjs** generates static pages, metadata and the sitemap. There are no API keys or external runtime services.

## Other hosts and domains

For cPanel use public_html under the selected domain. For Netlify or Vercel use npm run build with dist as the publish directory and the static site preset. The project uses actual .html pages, including projects.html and one file per case study. No single-page rewrite is needed. Use 404.html as the custom missing-page document. Keep the site at the domain root.

For a different domain, add it to the hosting account, follow that host’s DNS instructions at the registrar, enable HTTPS and update profile.domain without a trailing slash. Rebuild and publish the new files. Setting the domain in the code alone does not register a name or change DNS.

Manrope and Inter are served locally with their licenses. Icons use Lucide and Simple Icons. Brand marks belong to their respective owners.
