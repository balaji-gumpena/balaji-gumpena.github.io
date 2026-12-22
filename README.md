# Technical notes — plain HTML

Website: https://balaji-gumpena.github.io/

This site uses plain HTML, one shared CSS file, and one shared JavaScript file. There is no Jekyll, Ruby, Markdown conversion, JSON article index, or custom build step. GitHub Pages handles publishing.

Start with [MIGRATION.md](MIGRATION.md) to replace the previous Jekyll setup.

## Files you normally edit

| File or directory | Purpose |
| --- | --- |
| `index.html` | Homepage, topic panels, and article links |
| `system-design/bitly.html` | Supplied Bitly article |
| `tools/<slug>.html` | Future Tools articles |
| `ai-topics/<slug>.html` | Future AI articles |
| `system-design/<slug>.html` | Future System Design articles |
| `assets/css/blog.css` | Shared styles for every page |
| `assets/js/blog.js` | Shared reader controls |
| `assets/images/` | Article images and diagrams |
| `.nojekyll` | Empty marker that disables the Jekyll build |
| `404.html` | Missing-page screen for this domain |
| `CHATGPT-PROJECT-INSTRUCTIONS.md` | Formatting instructions for future generated articles |

Category `index.html` files redirect old section links to the matching homepage topic. `test/index.html` and `template-test/index.html` preserve the existing sample pages. These are deliberately absent from the homepage because they are layout tests, not published tutorials.

## Publish an article

1. Supply ChatGPT with `CHATGPT-PROJECT-INSTRUCTIONS.md`, `blog.css`, `blog.js`, a reference article, and the latest homepage `index.html`.
2. Supply your new article content, references, and images. Ask for the new article HTML and an updated homepage.
3. Put the article exactly one directory below the repository root, for example `tools/kafka.html`.
4. Add its images to `assets/images/`. Use unique descriptive filenames so an existing article's images are not overwritten.
5. Replace the homepage with the reviewed updated version. New articles are not discovered automatically.
6. Commit these changes together and check the published links.

Articles use `../assets/css/blog.css` and `../assets/js/blog.js`. The homepage uses `assets/css/blog.css` and `assets/js/blog.js`. Keep articles one directory deep. Moving an article deeper requires changing its relative paths.

To add a homepage link yourself, insert this inside the topic's `.topic-items`, replacing its empty/pending message when this is the first article:

```html
<a class="topic-blog-link" href="tools/kafka.html">
  <span>
    <strong>Understanding Kafka</strong>
    <span>Your short article description.</span>
  </span>
  <span aria-hidden="true">↗</span>
</a>
```

This is an example, not a Kafka article included in the package.

## Change the design

Edit `assets/css/blog.css` once to change styling across the site. Keep the existing HTML class names. Do not copy the CSS into individual articles. Shared JavaScript changes belong in `assets/js/blog.js`.

HTML headers and footers are repeated in each page. Changing their wording or structure requires updating those pages. Shared CSS changes their appearance, not their content.

The article remains readable without JavaScript. Native contents links and topic panels still work; copy buttons, reading progress, print buttons, and diagram zoom need JavaScript. You can always print using your browser's print command. Diagrams remain ordinary image links.

## Preview locally

Opening `index.html` in a browser is enough for a basic layout check. Clipboard features are more reliable through a local server. If Python 3 is available, run this from the repository root:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000/. This is an optional preview server, not a publishing dependency. `404.html` uses domain-root paths so it can also work when GitHub serves it for missing nested URLs; preview that page through a server.

## Package checks

See `VALIDATION.md` for checks performed on this package. Deployment to your GitHub repository has not been performed.
