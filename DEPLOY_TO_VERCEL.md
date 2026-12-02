# Publish Santa's CAD Lab Designs

This guide connects the included website to **GitHub**, then hosts it on **Vercel**.

## 1. Extract and preview

Extract the ZIP. Open the folder containing `index.html`, then double-click that file to preview the gallery.

The files inside this folder belong at the top level of the GitHub repository. Upload the extracted contents rather than the ZIP file itself.

## 2. Put the files on GitHub

Choose **one** of the following methods.

### Option A — GitHub Desktop: upload everything together

1. Install [GitHub Desktop](https://desktop.github.com/) and sign in.
2. Create a new repository named `santas-cad-lab-designs` in an empty location on your computer. Note the new repository folder that Desktop creates.
3. Copy **all contents** of the extracted website folder into that repository folder. `index.html` should be directly inside it, alongside `styles.css`, `scripts` and `assets`.
4. In Desktop, enter `Add Santa's CAD Lab website` as the commit summary and commit the changes. Select **Publish repository**, choose its visibility, and publish it to your GitHub account.

This method keeps the folder structure together. The official [GitHub Desktop guide](https://docs.github.com/en/desktop/overview/creating-your-first-repository-using-github-desktop) explains the same create, commit and publish workflow.

### Option B — GitHub in your browser: upload in batches

GitHub's browser uploader accepts up to **100 files per upload**, with a **25 MiB limit per file**. This site has 120 product images, so upload each category separately. [GitHub upload guidance](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)

1. Create a repository at [github.com/new](https://github.com/new) named `santas-cad-lab-designs`.
2. Choose **uploading an existing file** or **Add file → Upload files**. Upload the loose files at the top level of the extracted website folder and the **scripts** folder. Commit the upload to `main`. Keep the **assets** folder for the next steps.
3. At the repository's top level, choose **Add file → Create new file**. Enter `assets/images/README.md` as the filename, type `Product images`, and commit it. This creates the image folder path. [GitHub folder creation guidance](https://docs.github.com/en/repositories/working-with-files/managing-files/creating-new-files)
4. Open **assets → images** on GitHub. Choose **Add file → Upload files**. From your computer's `assets/images` folder, drag in the **keychains folder**, then commit. Upload each remaining folder the same way, returning to **assets → images** before each upload.

| Folder to drag into GitHub's `assets/images` folder | Product images |
| --- | ---: |
| `keychains` | 52 |
| `ball-ornaments` | 28 |
| `ellipse-ornaments` | 20 |
| `gourd-ornaments` | 20 |

After uploading, one complete image path should be `assets/images/keychains/K01_clear.webp`.

5. Open the **assets** folder on GitHub. Choose **Add file → Upload files**, drag in the **fonts** and **theme** folders from the extracted website's `assets` folder, and commit them. These contain the rounded lettering and illustrated winter background. Keep the font licence files in place.

The finished repository should contain `assets/images`, `assets/fonts`, and `assets/theme`.

## 3. Connect GitHub to Vercel

1. Sign in at [vercel.com](https://vercel.com/) and select **Add New → Project** (or **New Project**).
2. Connect GitHub if needed. Give Vercel access to this repository, then select **Import** beside `santas-cad-lab-designs`.
3. Confirm these settings. The included `vercel.json` supplies the static configuration.

| Setting | Value |
| --- | --- |
| Framework Preset | **Other** |
| Root Directory | Repository root — keep the default |
| Build Command | Empty |
| Output Directory | `.` — a single full stop |
| Install Command | Empty |
| Environment Variables | None required for this gallery |

If Vercel asks for a Build Command, enable **Override** and leave the field empty. This site is served directly from its HTML, CSS, JavaScript and images. [Vercel static build guidance](https://vercel.com/docs/builds/configure-a-build)

4. Select **Deploy**. When it finishes, open the production website link provided by Vercel.
5. Check the link on your phone: open each category, move between designs, and try all four finish buttons. Also open the production link in a private browser window to check the customer experience before sharing it.

Vercel's [Git repository guide](https://vercel.com/docs/git) covers importing the repository and deployment. After connection, updates to the configured production branch trigger new production deployments.

## If something looks wrong

| What you see | What to check |
| --- | --- |
| A 404 page | `index.html` is at the repository's top level; Root Directory is the repository root; Output Directory is `.`. |
| Missing product images | All four category folders uploaded into `assets/images`, with their original names and filename capitalisation. |
| Page appears without its layout | `styles.css` is beside `index.html`. |
| Category or finish buttons do not respond | Both `scripts/app.js` and `scripts/catalogue.js` uploaded in the `scripts` folder. |

## Update the gallery later

Edit the relevant file, then commit and push the change to the same GitHub repository. Check the new deployment before sharing it. Keep the existing image folder paths when replacing images.

Documentation checked: 2 December 2026. Configuration reference: [Vercel's `vercel.json` documentation](https://vercel.com/docs/project-configuration/vercel-json).
