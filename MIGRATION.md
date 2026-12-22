# Replace Jekyll with plain HTML

Repository: https://github.com/balaji-gumpena/balaji-gumpena.github.io

Live website: https://balaji-gumpena.github.io/

This package preserves the supplied new layout and uses shared CSS/JavaScript. It does not publish changes by itself.

## 1. Keep a rollback copy

On the repository page, choose **Code → Download ZIP** and keep that download separately. The repository was reviewed at commit `425b0c2` (`Add files via upload`). If you have added articles since then, preserve or convert them before deleting their Jekyll sources.

Create a working branch named `plain-html-migration` from `main`. Make the following changes there, then merge it when reviewed. Branch creation is optional if you prefer editing `main` directly, but edits to the publishing branch can trigger a deployment before all changes are finished.

## 2. Remove these old files and directories

| Remove | Reason |
| --- | --- |
| `index.md` | Replaced by `index.html` |
| `_config.yml` | Jekyll configuration is no longer used |
| `_layouts/` | Replaced by complete HTML pages |
| `_includes/` | Jekyll includes are no longer used |
| `_data/` | Topic listings are now in `index.html` |
| `_posts/` | Existing samples are converted to static HTML; check for newer posts first |
| `sections/` | Replaced by homepage topics and compatibility pages |
| `assets/css/notebook.css` | Replaced by `assets/css/blog.css` |
| `ARTICLE-TEMPLATE.txt` | Replaced by the new project instructions |
| `START-HERE.md` | Replaced by this guide and the new README |

Keep `.gitignore`. Keep any unrelated files or images you added. Keep `assets/images/template-flow.svg`, which the converted sample page still uses; the package also includes it. Do not delete the whole `assets` directory without retaining your own additional files.

No custom workflow was present in the reviewed repository. If you have since added a Jekyll build workflow under `.github/workflows/`, remove or disable that specific workflow when switching to branch publishing. Keep unrelated workflows.

Uploading a ZIP does not delete old repository files. These removals must be made explicitly.

## 3. Add the package files at the repository root

Extract the supplied ZIP on your computer. Upload its **contents**, not the ZIP itself and not an extra enclosing directory.

The repository root should contain:

- `.nojekyll` — empty file; its name begins with a dot.
- `index.html` and `404.html`.
- `assets/css/blog.css`, `assets/js/blog.js`, and `assets/images/`.
- `system-design/bitly.html` and `system-design/index.html`.
- `tools/index.html`, `ai-topics/index.html`, and `ai/index.html`.
- `template-test/index.html` and `test/index.html`.
- The new `README.md`, `MIGRATION.md`, `VALIDATION.md`, and `CHATGPT-PROJECT-INSTRUCTIONS.md`.

Replace `README.md` with the supplied version. Merge `assets/` with your existing directory; do not remove unrelated assets.

### Using the GitHub website

1. Switch to the migration branch.
2. Open each old file from the removal table and use the file menu to delete it. For a directory, use its directory menu's delete option when available. Commit the removals to the migration branch.
3. Choose **Add file → Upload files**. Drag the extracted files and directories into the upload area and commit to the migration branch. Check that `index.html` is at the top level, not inside `technical-blog-complete/` or another wrapper.
4. Check whether `.nojekyll` was included; some file managers hide files beginning with a dot. If missing, use **Add file → Create new file**, enter `.nojekyll`, leave its content empty, and commit it.
5. Open a pull request from `plain-html-migration` into `main`. Review the additions and deletions, then merge.

The main website normally continues using `main` while you prepare this branch. A branch does not automatically receive its own Pages preview.

## 4. Check GitHub Pages settings

Open **Settings → Pages** in the repository. Under **Build and deployment**, use:

| Setting | Value |
| --- | --- |
| Source | Deploy from a branch |
| Branch | `main` |
| Folder | `/ (root)` |

Save if changed. The `.nojekyll` file disables Jekyll processing. You do not need to configure a custom GitHub Actions workflow or install Ruby or Node.js. GitHub will still show its managed Pages deployment run under Actions; that is expected.

Do not select `/docs`, because the supplied homepage is in the repository root. Do not rename the repository; its existing name matches your website address.

## 5. Check the published website

After GitHub finishes deployment, check:

| Address | Expected result |
| --- | --- |
| `https://balaji-gumpena.github.io/` | New homepage with expandable topic panels |
| `https://balaji-gumpena.github.io/system-design/bitly.html` | Bitly article using shared styles |
| `https://balaji-gumpena.github.io/assets/css/blog.css` | Shared CSS file, not a 404 |
| `https://balaji-gumpena.github.io/tools/` | Opens the Tools topic on the homepage |
| `https://balaji-gumpena.github.io/system-design/` | Opens the System Design topic |
| `https://balaji-gumpena.github.io/ai/` | Opens the AI Topics topic |
| `https://balaji-gumpena.github.io/template-test/` | Original Kafka layout-test content, restyled |
| `https://balaji-gumpena.github.io/test/` | Original test article, restyled |
| `https://balaji-gumpena.github.io/missing/example` | Custom missing-page screen with working home link |

Section compatibility pages use an HTML redirect and a visible fallback link. These are not server-side HTTP 301 redirects. The archived samples are available at their old URLs but are not listed as real articles on the new homepage.

On a phone, check the header, contents menu, code scrolling, and diagrams. On desktop, check the sidebar and subsection highlighting. Try Copy, diagram zoom and Escape, and Print/PDF. If old styles appear, reload without the browser cache.

If a page is unstyled, check the asset paths and filename case first. If the homepage is missing, verify `index.html` and `.nojekyll` are both in the publishing root.

## 6. Publish future articles

Use the new project instructions. Each publication normally changes:

1. A new HTML article under `tools/`, `ai-topics/`, or `system-design/`.
2. Its images under `assets/images/`, if needed.
3. The homepage `index.html` with a link to the new article.

There are no automatic article listings. Ask ChatGPT to prepare both the article and the updated homepage using its latest version. Do not create `_posts` files or add YAML front matter.

## What changed in the supplied kit

- Preserved the homepage and Bitly layout, article text, and original media.
- Added `.nojekyll` and a custom missing-page screen.
- Fixed active contents tracking so subsection links can highlight.
- Added stable topic bookmarks and opening the matching panel from a URL fragment.
- Hid the duplicate header revision link on small screens; the article's revision link remains.
- Converted the two existing test pages to HTML and preserved their old URLs.
- Added section compatibility redirects and updated publishing instructions.

## Roll back

Revert the migration pull request in GitHub and merge the revert, then let Pages redeploy. If you edited `main` directly, revert all migration commits or restore your saved repository copy, including the original `_config.yml`, layouts, posts, and homepage, and remove `.nojekyll`. Keep Pages pointing to `main` and `/ (root)`.

## Official references

- [Create a GitHub Pages site and disable Jekyll with .nojekyll](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Configure the publishing branch and directory](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
