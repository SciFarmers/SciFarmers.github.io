---
layout: ../../layouts/Doc.astro
tool: TexFarm
---

## Install

Download the `.dmg`, open it, and drag **TexFarm** to Applications.

The first time, macOS says **“TexFarm” Not Opened**. This is not a bug. Apple shows it for every app without a paid Apple certificate, and we do not have one. You do this only once:

![The steps in macOS: Done, Privacy & Security, Open Anyway, and Open Anyway once more](../../assets/texfarm/install.png)

1. Click **Done**. Do not click Move to Trash.
2. Open **System Settings**, then **Privacy & Security**.
3. Scroll down to **Security**, and click **Open Anyway** beside TexFarm.
4. Click **Open Anyway** once more, and enter your password.

You do not need to install LaTeX or anything else.

## First start

![The start screen, with the downloads in the corner](../../assets/texfarm/start.png)

1. **Open folder.** Pick the folder that holds your `.tex` files. The app finds the main document by itself.
2. **Recent projects.** Next time, one click takes you back.
3. **First start only.** The app downloads two free programs, about 70 MB. Tectonic makes the PDF, and Pandoc makes the Word file. You can already write while they load.

If there is no network, the app tries again when you are back online. You can also click **Try again**.
If you have MacTeX, the app uses it for the PDF.

## Write and build

![The editor, with the files on the left and the PDF on the right](../../assets/texfarm/write.png)

1. **Files** of your project. Text, images, PDFs, and `.csv` or `.tsv` tables open in tabs.
2. **Source or Rich.** Rich shows headings, figures, tables and math as they look. The source shows at the cursor.
3. **Format.** Headings, bold, math, citations, search and text alignment. The alignment changes only the view.
4. **Build PDF**, or press ⌘S. The app saves by itself.
5. **The PDF.** Double-click a place in it to jump to its source. Press ⌘J to go the other way.

Long lines always fit the pane, also when the file has hard line breaks. The file itself keeps its breaks, so git shows only your real changes.

## Updates

The app looks for a new version when it starts, and once a day. Click **Update and restart**, and it does the rest.
It never updates without your click. To look yourself, choose **TexFarm > Check for Updates**.

Version 0.6.1 and older cannot do this. Download the new version once, and replace the old one in Applications.

## Look something up

![A click on a citation shows the paper](../../assets/texfarm/cite.png)

1. **Click a citation.** It also works in the PDF, and with figures and references.
2. **The paper.** Open it in Google Scholar, or go to its place in the `.bib` file.

⌘-click a citation to go to Google Scholar at once.

## Export to PDF and Word

![The Export menu](../../assets/texfarm/export.png)

1. **Export** is in the top bar.
2. Choose **PDF** or **Word**.

What you get in Word:

- Text, tables and equations that you can edit.
- The numbers of the PDF, for figures, tables, sections and equations.
- Citations as numbers, with the reference list.
- An image for each part that Word cannot hold, such as an algorithm or a nested table.

A problem in one place does not stop the export. The app lists the places that you should look at.

## Find an error

![The list of errors after a build](../../assets/texfarm/errors.png)

1. **The number of errors** in the last build. Click to show or hide the list.
2. **One error.** Click it to go to its line.
3. **Check** finds source that Tectonic cannot build, and fixes the simple cases. You can undo it.

## AI assistant

![The assistant below the editor](../../assets/texfarm/assistant.png)

1. **Show or hide it**, or press ⌘K.
2. **Choose the program** that you use, such as Claude Code, Codex or Gemini CLI. Install it and sign in to it first.
3. **Start** runs it in the folder of your paper.
4. **Revise selection** sends it the place of the text that you selected. You see the request before it goes out.

Keep your paper in git, so that you can look at each change and take it back.

## Keys

| Keys | Action |
|---|---|
| ⌘O | Open a project |
| ⌘S or ⌘Enter | Save and build |
| ⌘E | Switch between Source and Rich |
| ⌘J | Show this line in the PDF |
| ⌘B, ⌘I, ⌘/ | Bold, italic, comment |
| ⌘F | Find and replace |
| ⌘W, ⌃Tab | Close the tab, go to the next tab |
| ⌘K | Show or hide the AI assistant |
| ⌘+, ⌘-, ⌘0 | Make the app larger, smaller or normal |
| ⌥⌘Q | Hard-wrap the paragraph in the file |

## A paper that does not build

Tectonic builds most papers without a change. Click **Check** to see what stops yours.

| Problem | What to do |
|---|---|
| Commands of pdfTeX, some `microtype` options, `latin1` | **Fix all** in the Check list does it |
| `biblatex` | Add the option `backend=bibtex`, or use `natbib` |
| `minted` | Use `listings` |
| EPS figures, PSTricks | Convert the figures to PDF |
| Lua code | Install MacTeX and choose LuaLaTeX |

Line and page breaks can differ a little from pdfLaTeX. Check the final PDF with the engine that your journal uses.

## Your files and your privacy

- Your paper stays on your computer. The app has no account, and it sends us nothing about you or your papers.
- The app writes only what you edit. PDFs and build files go to `~/Library/Caches/texfarm`, not into your project.
- It asks before it overwrites a change that another program made.
- The app asks scifarmers.org once a day if there is a new version.
- Tectonic downloads LaTeX packages when a paper needs them.
- Google Scholar gets the title and first author of a paper, and only when you click it.
- An AI assistant sends text to its own provider. The app never sees your keys.

## Help

TexFarm is free, and we work on it in our own time. We fix what we can, but we cannot promise support.
Write to us with an [issue on GitHub](https://github.com/SciFarmers/TexFarm/issues). Say what you did, what you saw, and which version of macOS you have.

## Acknowledgements

TexFarm stands on the work of others. Thank you to everyone who writes and maintains these projects.

| Project | What it does here | Licence |
|---|---|---|
| [Tauri](https://tauri.app) | The app window | MIT or Apache-2.0 |
| [CodeMirror](https://codemirror.net) | The text editor | MIT |
| [PDF.js](https://mozilla.github.io/pdf.js/) | Shows the PDF | Apache-2.0 |
| [KaTeX](https://katex.org) | Draws math in Rich mode | MIT |
| [xterm.js](https://xtermjs.org) and [portable-pty](https://github.com/wezterm/wezterm) | The terminal of the assistant | MIT |
| [fflate](https://github.com/101arrowz/fflate) | Reads and writes Word files | MIT |
| [Tectonic](https://github.com/tectonic-typesetting/tectonic) | Makes the PDF | MIT, with parts under other open-source licences |
| [Pandoc](https://github.com/jgm/pandoc) | Makes the Word file | GPL-2.0 or later |

Tectonic and Pandoc are separate programs. The app downloads their official releases and does not change them.
The menu **TexFarm > Open-Source Licences** lists every library with its licence text.

Thank you also to Donald Knuth for TeX, to the LaTeX Project, and to the authors of the packages on [CTAN](https://ctan.org).

TexFarm itself is free under the [MIT licence](https://github.com/SciFarmers/TexFarm/blob/main/LICENSE).
