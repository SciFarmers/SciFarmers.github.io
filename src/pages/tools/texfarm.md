---
layout: ../../layouts/Doc.astro
tool: TexFarm
---

## Install

You do not need to install LaTeX or anything else.

### Windows

Download the installer and open it. It needs no administrator rights.

The first time, Windows says **Windows protected your PC**. This is not a bug. Windows shows it for new apps without a paid certificate, and we do not have one.

1. Click **More info**.
2. Click **Run anyway**.

There is no **Run anyway**? Then **Smart App Control** is on, and it blocks every app of this kind. We cannot change that from our side.

### Mac

Download the `.dmg`, open it, and drag **TexFarm** to Applications.

The first time, macOS says **“TexFarm” Not Opened**. This is not a bug. Apple shows it for every app without a paid Apple certificate, and we do not have one. You do this only once:

![The steps in macOS: Done, Privacy & Security, Open Anyway, and Open Anyway once more](../../assets/texfarm/install.png)

1. Click **Done**. Do not click Move to Trash.
2. Open **System Settings**, then **Privacy & Security**.
3. Scroll down to **Security**, and click **Open Anyway** beside TexFarm.
4. Click **Open Anyway** once more, and enter your password.

## First start

![The start screen, with the downloads in the corner](../../assets/texfarm/start.png)

1. **Open folder.** Pick the folder that holds your `.tex` files. The app finds the main document by itself.
2. **Open the guide.** This guide is also a LaTeX project in the app. Build it, change it and export it to try everything.
3. **Recent projects.** Next time, one click takes you back.
4. **First start only.** The app downloads two free programs, about 70 MB. Tectonic makes the PDF, and Pandoc makes the Word file. You can already write while they load.

If there is no network, the app tries again when you are back online. You can also click **Try again**.
If you have TeX Live or MacTeX, the app uses it for the PDF.

The pictures show a Mac. On Windows, press Ctrl instead of ⌘.

## Write and build

**The first build can take a few minutes.** Tectonic gets the LaTeX packages that your paper uses, and the app shows which one. This needs a network. The next builds take seconds, also without a network.

![The editor, with the files on the left and the PDF on the right](../../assets/texfarm/write.png)

1. **Files** of your project. Text, images, PDFs, and `.csv` or `.tsv` tables open in tabs.
2. **Source or Rich.** Rich shows headings, figures, tables and math as they look. The source shows at the cursor.
3. **Format.** Headings, bold, math, citations, search and text alignment. The alignment changes only the view.
4. **Build PDF**, or press ⌘S. The app saves by itself.
5. **The PDF.** Double-click a place in it to jump to its source. Press ⌘J to go the other way.

Long lines always fit the pane, also when the file has hard line breaks. The file itself keeps its breaks, so git shows only your real changes.

## Updates

The app looks for a new version when it starts, and once a day. Click **Update and restart**, and it does the rest.
It never updates without your click. To look yourself, click the round arrow beside the version at the bottom right, or choose **Check for Updates** in the menu **TexFarm** on a Mac, or **Help** on Windows.

Version 0.6.1 and older cannot do this. Download the new version once, and replace the old one in Applications.

## Look up a paper

Every citation leads to its paper, by DOI or through Google Scholar. You do not have to copy a title into the browser.

![A click on the citation of Watson and Crick shows the paper, with buttons for Google Scholar and DOI](../../assets/texfarm/cite.png)

1. **Click a citation.** It also works in the PDF, and with figures and references.
2. **Google Scholar** searches for the title and the first author. ⌘-click a citation goes there at once.
3. **DOI** opens the paper at its publisher. The button is there when the `.bib` file has a DOI.
4. **Show in .bib** goes to the entry.

Click **Open the guide** in the app to try it with these classics:

| Paper | DOI |
|---|---|
| Watson and Crick, 1953. The structure of DNA | [10.1038/171737a0](https://doi.org/10.1038/171737a0) |
| Shannon, 1948. A Mathematical Theory of Communication | [10.1002/j.1538-7305.1948.tb01338.x](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x) |
| Turing, 1937. On Computable Numbers | [10.1112/plms/s2-42.1.230](https://doi.org/10.1112/plms/s2-42.1.230) |
| Einstein, 1905. Zur Elektrodynamik bewegter Körper | [10.1002/andp.19053221004](https://doi.org/10.1002/andp.19053221004) |
| Darwin, 1859. On the Origin of Species | A book without a DOI, so the card offers Google Scholar |

To cite a paper, type `\cite{` and then a name or a word of its title. The list shows the entries of your `.bib` file that fit.

## Export to PDF and Word

![The Export menu](../../assets/texfarm/export.png)

1. **Export** is in the top bar.
2. Choose **PDF** or **Word**.

What you get in Word:

- Text, tables and equations that you can edit.
- The numbers of the PDF, for figures, tables, sections and equations.
- A thesis keeps its title page, abbreviations, contents and lists of figures and tables. Word asks once to update the fields. Click **Yes**, and it adds the page numbers.
- Citations look as in the PDF, with names or with numbers.
- Links work as in the PDF. Hold ⌘ and click a citation, a figure number or a line of the contents to go there.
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

On Windows, press Ctrl instead of ⌘, and Alt instead of ⌥.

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
| Lua code | Install TeX Live or MacTeX and choose LuaLaTeX |

Line and page breaks can differ a little from pdfLaTeX. Check the final PDF with the engine that your journal uses.

## Your files and your privacy

- Your paper stays on your computer. The app has no account, and it sends us nothing about you or your papers.
- The app writes only what you edit. PDFs and build files go to a cache folder of the app, not into your project.
- It asks before it overwrites a change that another program made.
- The app asks scifarmers.org once a day if there is a new version.
- Tectonic downloads LaTeX packages when a paper needs them.
- Google Scholar gets the title and first author of a paper, and only when you click it.
- An AI assistant sends text to its own provider. The app never sees your keys.

## Help

TexFarm is free, and we work on it in our own time. We fix what we can, but we cannot promise support.
Write to us with an [issue on GitHub](https://github.com/SciFarmers/TexFarm/issues). Say what you did, what you saw, and which version of macOS or Windows you have.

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
The menu entry **Licences** lists every library with its licence text.

Thank you also to Donald Knuth for TeX, to the LaTeX Project, and to the authors of the packages on [CTAN](https://ctan.org).

Copyright 2026 The SciFarmers Group. TexFarm is free for noncommercial use, also at universities and in public research. Its [source is public](https://github.com/SciFarmers/TexFarm). Companies need our written permission. The [PolyForm Noncommercial License 1.0.0](https://github.com/SciFarmers/TexFarm/blob/main/LICENSE) has the exact terms.
