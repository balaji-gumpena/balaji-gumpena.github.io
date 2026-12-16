# Blog starter for balaji-gumpena.github.io

A Jekyll starter to copy into your EXISTING GitHub Pages repository.
No GitHub changes or deployment have been made by preparing these files.

## Install once

1. Extract blog-starter.zip on your computer.
2. Open the balaji-gumpena.github.io repository on GitHub.
3. Choose Add file > Upload files.
4. Upload the CONTENTS of the extracted folder, preserving the directories.
   Do not upload the ZIP or place everything inside a blog-starter folder.
   The _layouts, _includes, _data, _posts, assets, and sections folders
   must appear at the repository root, next to _config.yml.
5. Replace the existing index.md with the included index.md.
   If you instead have index.html, replace that homepage with the supplied
   index.md; keep only one index file for the root URL.
6. Keep your existing _config.yml and README.md. Nothing in this package
   replaces them. Your existing theme: minima setting can remain.
7. Commit the changes to main. Wait for the Pages build under Actions.

If the GitHub upload interface omits underscore-prefixed folders, use
Add file > Create new file and enter the exact paths, or copy the files
into a local clone, commit, and push. Folder names must remain unchanged.

## Check these links

- https://balaji-gumpena.github.io/
- https://balaji-gumpena.github.io/tools/
- https://balaji-gumpena.github.io/tools/#kafka
- https://balaji-gumpena.github.io/template-test/
- https://balaji-gumpena.github.io/system-design/
- https://balaji-gumpena.github.io/ai/

The test uses /template-test/ to avoid conflicting with your existing /test/.
It should appear automatically on the homepage, in Tools, and under Kafka.
Topics are groups on the section page (such as /tools/#kafka), not separately
built topic pages. New topics appear automatically from article metadata.
Existing posts need section and topic fields to appear in these listings.

## Add an article: the only routine task

Create _posts/YYYY-MM-DD-your-article-name.md. Use a publication date that is
not in the future: future-dated Jekyll posts are normally not published yet.
Copy the included test article or use ARTICLE-TEMPLATE.txt as a starting point.

Required metadata:
- layout: article
- title: your article title
- section: tools OR system-design OR ai (exact lowercase keys)
- topic: a readable topic name, e.g. "Kafka", "Indexing", "MCP"
- summary: a short plain-text description
- permalink: a unique URL starting and ending with /, e.g. /ai/mcp/first-server/

Optional metadata:
- author: your name
- updated: YYYY-MM-DD (the last meaningful update)
- code_url: the example folder or a specific Git commit URL
- code_summary: a brief note about the supporting example

Then write the Markdown body. Headings, paragraphs, bullets, images, tables,
blockquotes, and fenced Java code get their appearance from the shared CSS.
Keep topic capitalization consistent so "Kafka" and "kafka" do not split groups.
Use a unique permalink for every article.

Commit the article. Its title, summary, topic, and link are picked up automatically.
Do not edit index.md, section pages, layouts, or sidebar links for a new article.

## Content and design are separate

- Article text and metadata: _posts/*.md
- Your name, shared labels, navigation sections, and footer: _data/blog.yml
- Homepage title and summary: index.md
- Reusable HTML: _layouts/*.html and _includes/notebook-card.html
- Visual styling: assets/css/notebook.css
- Article images: assets/images/

Templates contain placeholders and logic, with no fixed article title or body.
You do not need to use custom HTML tags in your article.

To add a wholly new TOP-LEVEL section later (outside the three already provided),
add its record to _data/blog.yml and one section page like sections/tools.md.
New topics within an existing section require only an article file.

## Optional example-code card

The test's code_url is commented out because the example code is not supplied.
Uncomment it when the supporting repository/folder exists. The link card is
hidden when code_url is absent. A video can be an ordinary Markdown link.

## Cleanup and verification

- The previous /test/ page is preserved. To apply this layout to it, set
  layout: article, section, topic, and summary in that post's metadata.
- Remove or mark the template test draft: true when you publish a real article
  if you no longer want the placeholder visible.
- Source metadata and route checks were run on this package. A complete Jekyll
  build was not run locally because Ruby/Jekyll are unavailable here. GitHub's
  Pages build is the final rendering check.
