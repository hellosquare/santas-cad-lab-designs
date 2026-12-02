# Santa's CAD Lab Designs

A Winterfest design gallery featuring the approved student CAD keychains and ornaments.

The visual theme follows the Santa's CAD Lab poster: deep blue, rounded bubble headings, and cartoon winter scenery.

## Browse the collection

Choose one of the four category windows. Use the left and right controls to browse designs, then choose **Green**, **Red**, **Clear**, or **Frosted** below the close-up image. Each design keeps its original catalogue code.

- Click or tap the image for a larger view; close it with the close button or Escape.
- Use a code button to jump directly to a design. Keyboard left/right arrows also browse the collection.
- Each design and finish has its own address ending, so the browser's address can be shared with the selection included.

The ordering message asks customers to place their order in Jinshuju and enter the design code, colour choice, and custom text. It is plain text; no Jinshuju form URL was supplied.

| Category | Design codes | Designs | Images |
| --- | --- | ---: | ---: |
| Keychains | K01–K13 | 13 | 52 |
| Ball ornaments | C01–C07 | 7 | 28 |
| Ellipse ornaments | E01–E05 | 5 | 20 |
| Gourd ornaments | G01–G05 | 5 | 20 |
| **Total** | | **30** | **120** |

All product images are the approved 1254 × 1254 WebP renderings, with original CAD artwork, polished acrylic edges and studio reflections. Green and red show translucent acrylic finishes.

## Preview on your computer

1. Extract the ZIP completely.
2. Open the extracted folder that contains `index.html`.
3. Double-click `index.html` to open it in your browser.

Keep the files and folders together. The gallery uses ordinary HTML, CSS and JavaScript, with its images included in the project. There is no dependency installation or build step.

## Put it online

Follow [DEPLOY_TO_VERCEL.md](DEPLOY_TO_VERCEL.md) for the GitHub upload and Vercel setup. It includes an all-files method using GitHub Desktop and a browser upload method with the images divided into manageable batches.

**Upload the extracted website files. The `index.html` file should appear at the top level of the GitHub repository.**

## Main files

| File or folder | Purpose |
| --- | --- |
| `index.html` | Page structure and main wording |
| `styles.css` | Colours, typography, layout and mobile styling |
| `scripts/app.js` | Gallery navigation, close-up viewer and finish switching |
| `scripts/catalogue.js` | Categories, design codes and image paths |
| `assets/images/` | All 120 approved product images, organised by category |
| `assets/fonts/` | Local Lilita One and Nunito fonts, with their open font licences |
| `assets/theme/` | The illustrated blue winter background |
| `vercel.json` | Static website settings for Vercel |
| `DEPLOY_TO_VERCEL.md` | Publishing instructions |

## Make a small update

- **Change the page wording:** edit `index.html`.
- **Change the colours or spacing:** edit `styles.css`.
- **Replace a product image:** keep its existing filename and folder, for example `assets/images/keychains/K01_clear.webp`.
- **Add a new design:** add its four finish images to the correct category folder, then add the matching code and paths in `scripts/catalogue.js`.

Image filenames are case-sensitive when hosted. Keep names such as `K01_clear.webp` exactly as written. Open the gallery and check the changed category after an update.

The fonts and background are bundled with the site. Upload the complete `assets` structure so the poster theme appears correctly.

The images are rendered product previews based on the student CAD files.
