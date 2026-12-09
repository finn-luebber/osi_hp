# Editing the OSI Lübeck website

Everything on the website is edited at **`<website address>/admin/`**. There is no link to it on the website, so bookmark it. Log in with your GitHub or GitLab account.

**For security, the editor logs you out by itself:** when you close the editor tab (reloading the page is fine), and after 30 minutes without activity. Two minutes before, a notice offers **Stay logged in**. Save your work before taking a long break; if you are logged out with unsaved changes, the editor usually offers to restore them after you log in again. On GitHub, a login also ends after 8 hours at the latest. Each time you save, the change is stored in the repository, and the website is updated **one to two minutes later**.

## Add a news item with a date and a picture

1. **Log in** at `/admin/`.
2. **Upload the picture:** click **Media** at the top, then **Upload**, and choose the file. Best size: 1600 × 900 pixels, landscape, main subject in the middle. The file name is cleaned up automatically (no spaces or umlauts).
3. **New news item:** in **News**, click **+ News item**.
4. **Fill in the basics:** title, publication date (usually today), short summary (one or two sentences), and the text.
5. **Featured image:** **Choose an image**, click your picture, **Choose selected**. Then write a short **description** of what the picture shows.
6. **Show on and labels:** choose where the news appears: **Home** is preset; add **Open Science**, **Citizen Science** and/or **Meta Science** as needed (one to four places; remove Home with its × if it should not be on the homepage). Labels are words separated by commas, for example `Events, Workshops`.
7. **The date to remember:** switch on **Date to remember**, choose the **kind** (talk, workshop, conference, deadline, award ceremony, event), enter the **date** (for a deadline: the last day), and if needed the **last day**, **time** and **place**.
8. **Publish:** click **Publish › Publish now**. "Entry saved" confirms it.

About two minutes later:

- the news appears at the top of **News**, and in the latest-news box of every place chosen under **Show on**,
- until the date has passed, it can appear in the **Upcoming** box of every place chosen: the homepage and/or the pages of the chosen areas (each box lists its next three dates),
- on the News page it shows the date in a block on the left, which turns grey once the date has passed.

To show it in the large **Featured** band, choose the pages under **Featured on**: Home, Open Science, Citizen Science and/or Meta Science, each independently – for example only Citizen Science. Leave it empty for no band. Each page shows its newest news featured there; usually choose pages that are also under **Show on**. A news item marked **Draft** is saved but not shown.

## Featured news from before version 1.11

Older news had one switch, "Show in the Featured band", that featured them on every page they were shown on. They keep doing so until the one-off migration has run (see docs/HOSTING.md); after that, their pages are listed under **Featured on** and can be changed one by one. Until then, the editor shows **Featured on** empty for them, and emptying it does not remove them from the band.

## News brought over from the old website

They are shown on **Home** only. Open each in **News** and add the areas under **Show on** where it fits; for past talks you can also add the date to remember.

## Materials: PDFs and other files, recordings

Box pages and news items can list up to five **materials** below their text, each with its type and size (for example "PDF · 2.1 MB") or, for links, the website it leads to.

**In the editor:** fill in **Material 1: title**, then either **Material 1: file** (Choose a file › Upload) or **Material 1: or a link instead of a file**. Use Material 2 to 5 for more. Uploaded files are saved in `content/files/` and published unchanged at `/files/<name>`.

- **Allowed file types:** PDF, Word, PowerPoint, Excel, OpenDocument, CSV, text and ZIP. Other types (for example HTML or SVG) are not published, for safety; the build log names them.
- **File names:** letters, digits, `-` and `_` are safest; the editor cleans up names by itself when uploading.
- **Size:** files over 20 MB are named in the build log. Recorded lectures do not belong in the repository: upload them to Zenodo (citable, with a DOI), YouTube, Vimeo or a university service, and enter the link instead.
- **In the text:** a file can also be linked anywhere in a text, e.g. `[Slides (PDF, 2 MB)](/files/2026-01-talk-slides.pdf)`.

**Without the editor:** put the file into `content/files/` (GitHub › Add file › Upload files), and add to the page's front matter:

```
material_1_title: "Slides of the talk"
material_1_file: /files/2026-01-talk-slides.pdf
material_2_title: "Recording on Zenodo"
material_2_url: "https://zenodo.org/records/…"
```

## Pictures in previews and portraits

News cards (homepage and area pages) and the News list show a **cut-out** of the featured picture; portraits are shown as **circles**. By default, the cut-out is chosen automatically: the build looks for the most striking part of the picture, usually people and faces. If a head or something important is cut off anyway, open the news item or team member and choose under **Cut-out of the featured image in previews** (or **Cut-out of the portrait**) which part should stay visible: Top, Top left, Centre, Bottom right and so on. Empty or *Automatic* means automatic. The news page itself always shows the whole picture.

## Other content

| What | Where in the editor | Notes |
|---|---|---|
| Team member | **Team › + Team member** | For each area choose *not in this area*, *member* or *head*. Heads appear in the homepage columns and at the top of their area page. Portrait: square, 800 × 800 pixels, face in the middle; it is shown as a circle. **About**: one or more paragraphs on background, motivation and research, shown on the member's own page (`/team/<name>/`), which opens when the name or portrait on the Team page is clicked. Lower **order** numbers come first. |
| Box of an area | **Open Science: boxes** (and the other two) **› + box** | Title and summary show in the box; **Text of the box's page** is the box's own page. Order by the **order** number. Subheadings can fold: the subheading and its text, up to the next subheading, become a section that readers click to open or close; open sections stay open until clicked again. **Single subheadings:** start the subheading with a plus sign, e.g. `+ Past talks` (in Markdown: `## + Past talks`); the plus sign is not shown. Other subheadings stay normal, so a page can mix both, or have no subheadings at all. **All subheadings:** switch on **Fold all subheadings into sections that open on click**. A link to a section opens it, e.g. `/open-science/open-access/#why-open-access`. |
| Page texts | **Page texts › Homepage** etc. | All headlines and texts, activities and information boxes. Lists have **Add** buttons, a cross to remove, and can be dragged to reorder. |
| Legal pages | **Page texts › Imprint / Privacy policy / Accessibility** | Update the date at the end when you change them. The accessibility statement should be reviewed once a year. |
| Hosting part of the privacy policy | **Page texts › Privacy policy: hosting paragraph** | The website shows the paragraph that fits where it is hosted, by itself. |
| Contact e-mail | **Settings › Contact** | |

To **remove** something, open it and click **Delete entry**. To **hide** a team member or box for a while, switch on **Hide from the site**.

## Writing texts

| What | How |
|---|---|
| Link | `[link text](https://address)`, or to a page of the site: `[Team](/team/)` |
| Bold, italics | `**bold**`, `*italics*` (or the B and I buttons) |
| Subheading (longer texts) | the H button, or a line starting with `## ` |
| List | the list button, or lines starting with `- ` |
| Picture inside a text | the **+** button › Image, or `![description](/uploads/name.jpg)` on a line of its own; the description becomes the caption |

Code typed into a text is shown as text and never run.

## Undoing a change

Every save is a commit. In the repository on GitHub or GitLab, open **History** of the file (or the list of commits) to see who changed what. An earlier version can be restored there ("Revert"), or ask the person who looks after the site.

## Without the editor

All content is plain text in the folder `content/`, so it can also be edited in GitHub's or GitLab's web editor:

| Folder | Contents |
|---|---|
| `content/news/` | one file per news item, `YYYY-MM-DD-title.md` |
| `content/team/` | one file per team member |
| `content/topics/<area>/` | one file per box |
| `content/pages/` | page texts |
| `content/uploads/` | pictures |
| `content/files/` | materials (PDFs and other documents) |

If a file has a mistake (missing date, picture not found, wrong link address), the website is still built, without that part; the build log lists the problem.
