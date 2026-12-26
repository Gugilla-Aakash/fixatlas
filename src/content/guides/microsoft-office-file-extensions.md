---
title: "Microsoft Word, Excel and PowerPoint file extensions explained"
description: "What .docx, .doc, .xlsx, .xlsm, .csv, .pptx and .ppsx mean, which to use when sending files, and how extensions differ from the apps that open them."
category: "File Formats"
pubDate: 2026-12-22
updatedDate: 2026-12-26
tags: ["microsoft office", "word", "excel", "powerpoint", "file extensions", "docx", "xlsx", "pptx"]
platform: "Windows, macOS and web"
guideImage: "/images/file-extensions.svg"
guideImageAlt: "Original diagram showing files labelled docx, xlsx and pptx"
featured: true
sources:
  - label: "Microsoft Support — Learn about file formats"
    url: "https://support.microsoft.com/en-us/office/collab-files/learn-about-file-formats"
summary: "The extension (`.docx`, `.xlsx`, `.pptx`) is the file’s “type label”. Modern Office formats (2007+) end in x for XML-based files or m when macros are stored. The same content can exist as an old-format `.doc/.xls/.ppt`, a macro-enabled `.docm/.xlsm/.pptm`, a template, or a plain-data file like `.csv`."
---
## Microsoft Word extensions

| Extension | What it is | Use it when |
| --- | --- | --- |
| `.docx` | Default Word document (2007+) | Normal documents you send or share |
| `.doc` | Legacy Word format (Word 97–2003) | Compatibility with very old systems only |
| `.docm` | Macro-enabled document | The file contains macros you intentionally need to run |
| `.dotx` / `.dot` | Document template (.dotx current, .dot legacy) | Reusable starting templates |
| `.dotm` | Macro-enabled template | Templates that ship macros |
| `.rtf` | Rich Text Format | Simple formatted text exchanged between word processors |
| `.odt` | OpenDocument Text | LibreOffice/Google Docs-centred workflows |

## Microsoft Excel extensions

| Extension | What it is | Use it when |
| --- | --- | --- |
| `.xlsx` | Default Excel workbook (2007+) | Normal spreadsheets to share |
| `.xls` | Legacy Excel format (Excel 97–2003) | Compatibility with very old systems only |
| `.xlsm` | Macro-enabled workbook | VBA macros must travel with the file |
| `.xlsb` | Binary workbook | Large/complex workbooks where Excel advises performance benefits |
| `.csv` | Comma-separated values | Plain data exchange — **no formulas, formatting or multiple sheets** |
| `.ods` | OpenDocument Spreadsheet | LibreOffice/Google Sheets-centred workflows |

<div class="warning">

**Warning on `.csv`:** saving a workbook as CSV keeps only the visible sheet’s values. Formulas, formatting, charts and other sheets are discarded. Keep an `.xlsx` master copy.

</div>

## Microsoft PowerPoint extensions

| Extension | What it is | Use it when |
| --- | --- | --- |
| `.pptx` | Default PowerPoint presentation (2007+) | Normal decks you send or share |
| `.ppt` | Legacy format (PowerPoint 97–2003) | Compatibility with very old systems only |
| `.pptm` | Macro-enabled presentation | Macros must travel with the file |
| `.ppsx` / `.pps` | Slideshow views | Opens straight into presentation mode (current/legacy) |
| `.potx` / `.potm` | Presentation template | Reusable deck templates |
| `.odp` | OpenDocument Presentation | LibreOffice/Google Slides-centred workflows |

## X, M and the older formats — the pattern

- **Ends in `x`** (docx, xlsx, pptx): Office Open XML format, the default since Office 2007. Smaller, more robust, and cannot store macros.
- **Ends in `m`** (docm, xlsm, pptm): same XML base **plus macros**. Email gateways often block these, and recipients rightly treat unexpected macro files with suspicion.
- **No x/m (doc, xls, ppt):** binary formats from Office 97–2003. Fine to open, but avoid creating new files this way unless a recipient truly needs legacy compatibility.
- **Templates** (dotx, xltx, potx families) create a fresh document from styling/content each time they’re opened.

## Which format should I send?

1. **Default to `.docx` / `.xlsx` / `.pptx`** for everyday sharing.
2. Send `.pdf` (via Save As/Export) when formatting must not change and the recipient shouldn’t edit.
3. Use `.csv` only when the other side actually wants raw data.
4. Add a macro format (`.xlsm` etc.) only when macros are genuinely required — and warn the recipient before sending, since many organisations block them.

## FAQ

### Can I just rename .doc to .docx?
No. Renaming changes only the label, not the file’s internal format. Open and **Save As** in the correct format instead. Word/Excel/PowerPoint will happily convert for you.

### Why does Windows hide extensions?
Windows hides known extensions by default, so `report.docx` may display as just `report`. You can show them in File Explorer → View → Show → File name extensions. Be cautious with double extensions like `invoice.pdf.exe` — that’s an executable, not a document.
