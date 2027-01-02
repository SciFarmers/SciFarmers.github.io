---
layout: ../../layouts/Doc.astro
tool: TexFarm
---

## New in 0.9

- **See every change.** New text is blue, and removed text is red with a line through it. You see it while you write, and in the PDF.
- **Comment like on paper.** Select words in the text or in the PDF, and write what you think.
- **Work with anybody.** Send one PDF. Your co-authors answer in their own PDF reader, and TexFarm reads their comments back.
- **Approve with one click.** When a co-author crossed out, inserted or replaced words, TexFarm changes your text. When it is not sure of the place, it leaves the text alone and takes you there.
- **A report of all comments,** with names, dates and decisions.
- **Repair a broken paper.** Click **Repair the errors** after a build with errors. TeX itself tests every idea, and you see the list before anything changes.
- **Keep versions by name,** such as “First submission”, and see what changed since any of them.
- **A built-in terminal for native AI assistants.** Drag it to the place that you like.
- **Read the abstract at once.** Click a citation, and the card shows the abstract of the paper.
- **Check a reference without leaving your place.** Click it, in the text or in the PDF, and see the section, figure, table or equation.
- **Write without code.** In Visual you type into bold words, headings and table cells as they look.
- **Better spelling.** Right-click a word with a red line and pick the right one. No text leaves your computer.
- **Undo and Redo buttons,** and a **Clean up** for files that nobody needs any more.
- **Shortcuts at hand.** Rest the mouse on a button to see what it does and its keys.
- **A new look.** Four colour themes and 20 fonts.

[How Review works](#review-with-your-co-authors)

## Install

You do not need to install LaTeX or anything else.

### Windows

Download the installer. It is for Windows 10 and 11, and it needs no administrator rights.

The first time, Windows says **Windows protected your PC**. This is not a bug. Windows shows it for new apps without a paid certificate, and we do not have one.

![The steps in Windows: open the installer, More info, and Run anyway](../../assets/texfarm/install-windows.png)

1. Open the installer from your Downloads folder.
2. Click **More info**.
3. Click **Run anyway**.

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
2. **New paper.** Start with a small template that builds at once. It has a figure, a table, an equation and a reference list.
3. **Open the guide.** This guide is also one LaTeX file in the app. Build it, change it and export it to try everything.
4. **Recent projects.** Next time, one click takes you back.
5. **First start only.** The app downloads two free programs, about 70 MB. Tectonic makes the PDF, and Pandoc makes the Word file. You can already write while they load.

If there is no network, the app tries again when you are back online. You can also click **Try again**.
The app builds with Tectonic. If you have TeX Live or MacTeX, you can choose pdfLaTeX, XeLaTeX or LuaLaTeX in the top bar.

The pictures show a Mac. The app looks the same on Windows.

## Write and build

**The first build can take a few minutes.** Tectonic gets the LaTeX packages that your paper uses, and the app shows which one. This needs a network. The next builds take seconds, also without a network. Tectonic can write only into its own build folder, so a paper from somebody else cannot change your files.

![The editor, with the files on the left and the PDF on the right](../../assets/texfarm/write.png)

1. **Files** of your project. Text, images, PDFs, and `.csv` or `.tsv` tables open in tabs.
2. **Source or Visual.** Visual shows headings, figures, tables and math as they look, and you edit them that way. Stay on **Visual** with the mouse for the ticks **Show code** and **Flow text**.
3. **Format.** Headings, bold, math, citations, search and text alignment. **A−** and **A+** change the size of the text here. In Visual, drag the two green handles under the buttons to set the empty space beside the text. All of this changes only the view.
4. **Build PDF**, or press ⌘Enter (Windows: Ctrl+Enter). The app saves by itself. The name beside it is the document that it builds. Click the name to choose another one, or to build after every save.
5. **The PDF.** Double-click a place in it to jump to its source. Press ⌘J (Windows: Ctrl+J) to go the other way. ⌘F (Windows: Ctrl+F) searches here when the mouse is over it.
6. **The two arrows** match the sides. → brings the PDF to the place in the source, and ← brings the source to the place in the PDF.
7. **Font** offers 20 fonts for the text that you write. Source and Visual keep a font each.
8. **Look** changes the colours: Fresh mint, White paper, Warm sun or Quiet night.

Long lines always fit the pane, also when the file has hard line breaks. The file itself keeps its breaks, so git shows only your real changes.

## Review with your co-authors

![Review: new text in blue in the editor and in the PDF, and a button to comment on the selected words](../../assets/texfarm/review.png)

1. **Writing or Review.** Review shows changes and comments. Writing is the paper alone.
2. **Review asks which version to compare with:** the one of now, an older one from the list, or an older folder. New text is blue, and removed text is red with a line through it. Your `.tex` files stay clean.
3. **Comment.** Select words in the text or in the PDF, and write what you think.
4. **Export** makes one PDF with the changes and comments for your co-authors. Every PDF reader shows the comments.

**Versions.** Give a version a name when you keep it, such as “Sent to co-authors”. It stays in the list until you delete it, also after **Stop**. The pencil beside a version renames or deletes it. A deleted version goes to the trash of your computer.

**Import**, over the PDF, reads the comments that your co-authors wrote into that PDF. When a co-author crossed out, inserted or replaced words, **Approve** makes that change in your `.tex` file. ⌘Z takes it back. For all other comments, **Approve** and **Reject** record your decision.
**Export > Comment report** lists every comment with names, dates and decisions.

Your comments and the kept version stay in a folder of the app on your computer, and not in your project.

## Updates

The app looks for a new version when it starts, and once a day. Click **Update and restart**, and it does the rest.
It never updates without your click. To look yourself, click the round arrow beside the version at the bottom right, or choose **Check for Updates** in the menu **TexFarm** on a Mac, or **Help** on Windows.

Version 0.6.1 and older cannot do this. Download the new version once, and replace the old one in Applications.

## Look up a paper

Every citation leads to its paper, by DOI or through Google Scholar. You do not have to copy a title into the browser.

![A click on the citation of Shannon shows the paper and its abstract, with buttons for Google Scholar and DOI](../../assets/texfarm/cite.png)

1. **Click a citation.** It also works in the PDF, and with figures and references.
2. **Google Scholar** searches for the title and the first author. A click with ⌘ (Windows: Ctrl) goes there at once.
3. **DOI** opens the paper at its publisher. The button is there when the `.bib` file has a DOI.
4. **Show in .bib** goes to the entry.

**The abstract** shows on the card too. It comes from your `.bib` file, or from Europe PMC, OpenAlex, Crossref, arXiv or Semantic Scholar. Not every paper has one there. A paper without a DOI is matched by its title and first author, and a small warning asks you to check it on Google Scholar.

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
- The numbers of the PDF, for figures, tables, sections, equations and theorems.
- A thesis keeps its title page, abbreviations, contents and lists of figures and tables. Word asks once to update the fields. Click **Yes**, and it adds the page numbers.
- Citations look as in the PDF, with names or with numbers.
- Links work as in the PDF. Hold ⌘ (Windows: Ctrl) and click a citation, a figure number or a line of the contents to go there.
- An image for each part that Word cannot hold, such as an algorithm, a nested table or a rare formula.

**The app checks its own work.** It compares the Word file with the PDF, and lists words, numbers and units that are missing. Click one to see its place.

A problem in one place does not stop the export. No converter is perfect, so read the Word file once before you send it.

Version 0.8.0 and older could write wrong units, such as 10 m for 10 µm, and leave some formulas as code. Please update, and export such a paper again.

## Find an error

![The list of errors after a build](../../assets/texfarm/errors.png)

1. **The number of errors** in the last build. The list opens by itself, and a click here hides or shows it. Warnings stand here too.
2. **One error.** Click it to go to its line.
3. **Repair the errors** looks for ways to correct them, and TeX tests each one. You see every line before and after, and nothing changes until you agree. You can undo it.
4. **Source that Tectonic cannot build** is found when you open a project, and the app offers to fix the simple cases. You can undo it. This menu checks it again.

## Built-in terminal for native AI assistants

![The terminal below the PDF](../../assets/texfarm/assistant.png)

1. **Show or hide it**, or press ⌘K (Windows: Ctrl+K).
2. **Drag this bar** to move the terminal: below the text, below the PDF, below both, to the left, to the right, or in place of the PDF.
3. **Your own shell**, in the folder of your paper. Start Claude Code, Codex or any other assistant that you have installed.
4. **Revise selection** gives the assistant the place of the text that you selected. You see the request before it goes out.

On Windows, the shell is PowerShell.

Keep your paper in git, so that you can look at each change and take it back.

## Keys

| Mac | Windows | Action |
|---|---|---|
| ⌘O | Ctrl+O | Open a project |
| ⌘Enter | Ctrl+Enter | Save and build |
| ⌘S | Ctrl+S | Save |
| ⌘E | Ctrl+E | Switch between Source and Visual |
| ⌘J | Ctrl+J | Show this line in the PDF |
| ⌘B, ⌘I, ⌘/ | Ctrl+B, Ctrl+I, Ctrl+/ | Bold, italic, comment |
| ⌘F | Ctrl+F | Find in the PDF or in the source, wherever the mouse is |
| ⌘W, ⌃Tab | Ctrl+W, Ctrl+Tab | Close the tab, go to the next tab |
| ⌘K | Ctrl+K | Show or hide the terminal |
| ⌘+, ⌘-, ⌘0 | Ctrl++, Ctrl+-, Ctrl+0 | Make the app larger, smaller or normal |
| ⌥⌘Q | Ctrl+Alt+Q | Hard-wrap the paragraph in the file |

## A paper that does not build

Tectonic builds most papers without a change. When you open a project, the app shows what stops yours. To check again, use the menu **Tectonic** in the top bar.

| Problem | What to do |
|---|---|
| Commands of pdfTeX, some `microtype` options, `latin1` | **Fix all** in the Check list does it |
| `biblatex` | Nothing. The app gets the program Biber once, about 92 MB on a Mac and 45 MB on Windows |
| `minted` | Use `listings` |
| EPS figures, PSTricks | Convert the figures to PDF |
| Lua code | Install TeX Live or MacTeX and choose LuaLaTeX |

Line and page breaks can differ a little from pdfLaTeX. Check the final PDF with the engine that your journal uses.

## Your files and your privacy

- Your paper stays on your computer. The app has no account, and it sends us nothing about you or your papers.
- The app writes only what you edit. PDFs and build files go to a cache folder of the app, not into your project.
- It asks before it overwrites a change that another program made.
- The app asks scifarmers.org once a day if there is a new version.
- Tectonic downloads LaTeX packages when a paper needs them. The app gets Biber when a paper needs it.
- For papers without an abstract in your `.bib` files, the app sends the DOI, title and first author to Europe PMC, OpenAlex, Crossref, arXiv or Semantic Scholar, and nothing else. It does this once when you open a project, so that a click shows the abstract at once. The tick **Abstract** on the card turns this off.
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
| [KaTeX](https://katex.org) | Draws math in Visual mode | MIT |
| [xterm.js](https://xtermjs.org) and [portable-pty](https://github.com/wezterm/wezterm) | The terminal | MIT |
| [fflate](https://github.com/101arrowz/fflate) | Reads and writes Word files | MIT |
| [Tectonic](https://github.com/tectonic-typesetting/tectonic) | Makes the PDF | MIT, with parts under other open-source licences |
| [Pandoc](https://github.com/jgm/pandoc) | Makes the Word file | GPL-2.0 or later |

Tectonic and Pandoc are separate programs. The app downloads their official releases and does not change them.
The menu entry **Licences** lists every library with its licence text.

Thank you also to Donald Knuth for TeX, to the LaTeX Project, and to the authors of the packages on [CTAN](https://ctan.org).

Copyright 2026 The SciFarmers Group. TexFarm is free for noncommercial use, also at universities and in public research. The [source up to version 0.8](https://github.com/SciFarmers/TexFarm) is public. Companies need our written permission. The [PolyForm Noncommercial License 1.0.0](https://github.com/SciFarmers/TexFarm/blob/main/LICENSE) has the exact terms.
