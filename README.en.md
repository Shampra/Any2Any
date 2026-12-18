# Any2Any — Anytype / Notion → Anytwo

**[Français](README.md) · [English](README.en.md)**

**Any2Any** is a tool for importing **Anytype** or **Notion** into **Anytwo**. Its local web interface lets you choose the source, check access, select content and configure the destination. Both sources reuse the same Anytwo backend. Anytype and Anytwo use local APIs; Notion uses its Internet API.

> [!WARNING]
> **Experimental tool — Anytwo alpha builds**
>
> Any2Any was developed and used to **test alpha versions of Anytwo**, not as a stable or officially supported migration solution. It works in certain scenarios, but **there is no guarantee of compatibility with future Anytwo versions, successful migration, or the accuracy, completeness, or quality of imported items**. APIs and data formats may change without notice.
>
> **Do not migrate the only copy of important data.** Back up your data, begin with a few objects in a **test Anytwo space**, and check the results manually. There is no automatic rollback or guarantee against duplicate imports.

## Features

- **Anytype selection**: spaces, collections, types and objects, with optional linked objects.
- **Anytype stop and resume**: persistent mappings across imports, completion of links across selections and protection of detected manual edits, without a fixed object-count ceiling.
- **Notion selection**: a tree with three selectable levels; selected branches include their deeper descendants. Linked objects outside the tree are optional.
- **Notion views and properties**: compatible inline and collection views, filters, sorts, grouping, gallery settings, two-way relations and rollups.
- **Anytype widgets**: shortcuts to imported pages and collections are added to Overview in source order, using Link or Views.
- **Anytwo destination**: choose an existing space or create one. Anytype can also use an existing collection where that mode is offered. Each imported Notion data source creates its own collection/supertag and properties; its schema is not merged into an existing collection.
- **Content migration**: pages, properties and relations, formatted text, links, images, and other files, subject to the current converter’s capabilities.
- **Optional Anytype chat archives**: disabled by default; one archive page per source-space chat, with authors, dates, replies, reactions and attachments according to the files option. Chats remain outside ordinary page/type imports.
- **Read-only sources**: neither Anytype nor Notion is modified. Notion files are downloaded over the Internet without sending the API token to their hosts.
- **Pre-import simulation**: use **Test** to inspect the planned scope without writing to Anytwo.
- **Migration report**: imported objects, why they were included, adaptations, unsupported features, and errors, with JSON export.
- **Multilingual interface**: French, English, and German; your selection is saved in the browser.

## Getting started

**Requirements:** a running **Anytwo** client. The **standalone Windows** archive bundles Python; the **source** archive requires Python **3.10+**. For Anytype imports, also open its desktop client and authorize its API. For Notion, provide a connection token with read access to the selected pages; the Notion desktop client is not required. No additional Python libraries are needed.

1. Open the [GitHub releases](https://github.com/Shampra/Any2Any/releases) and download the **application archive** attached to the desired release. Extract it into a dedicated folder and open that folder. The attached SHA-256 file can be used to verify the download.
2. Open Anytwo and, for an Anytype import, Anytype.
3. Start the application for your system:
   - **Windows standalone**: double-click **`Any2Any.exe`** at the top level of the archive.
   - **Windows source**: double-click **`demarrer.bat`**.
   - **macOS**: double-click **`Any2Any.command`**. If macOS blocks it, right-click the file, choose **Open**, then confirm. The terminal prints the local address.
   - **Linux or a terminal**: `./Any2Any.command` or `python3 app/server.py --profile unified`.
4. The browser opens `http://127.0.0.1:8766`. If it does not, open that address yourself; it is also printed in the terminal.
5. Choose **Anytype** or **Notion** in the welcome dialog, then complete the access checks. Saved Notion tokens are checked automatically.
6. Select your content and destination. Run **Test**, then **Import**.
7. Close the terminal window (or press `Ctrl+C`) to stop the application; settings are kept for next time.

### Folder layout

The Windows archive has `Any2Any.exe` at the top level, dependencies under `_internal/` and documentation under `documentation/`. Keep these folders alongside the executable.

The repository and source archive keep launchers at the top level (`demarrer.bat`, `demo.bat`, `Any2Any.command`) and runtime files under `app/`. The repository’s `dev/` folder groups tests and development tools and is excluded from the application archive.

If port `8766` is already in use, the application picks the next one: the address actually used is printed in the terminal. No administrator rights are required and nothing is exposed outside `127.0.0.1`.

### First launch of the executable

**`Any2Any.exe`** is produced by GitHub Actions for every release and attached to it. It installs nothing and does not need Python, but Windows may show a SmartScreen warning (unsigned publisher): click **More info**, then **Run anyway**. The executable, `_internal/` and `documentation/` must stay together. You can put a shortcut to `Any2Any.exe` on your desktop.

### Connect your source

- **Anytype**: keep Anytype and Anytwo running. Choose **Authorize in Anytype**, then complete the pairing request. Source reads use the local API.
- **Notion**: create an internal connection with read access and share the pages/databases you want to import with it. Enter the token only in the tool’s local form. Sharing a page containing a linked view may not grant access to its original database. On Windows, the token can be remembered and later forgotten in settings. Internet access is required; the Notion desktop app can remain closed. See the [Notion connection guide](docs/NOTION-API.en.md).

The API status button at the top right reopens connection settings. **Retrieve files** and **Import linked items** options adapt to the source and selected scope.

Use `demo.bat` (Windows), `Any2Any.command --demo` (macOS) or `python app/server.py --demo` to explore sample content without real writes. Import stays disabled in this mode, but the interface and language selection can be tested freely. The source selector at the top lets you switch applications later.

The interface listens on `127.0.0.1`, starting at port `8766`. On Windows, settings are stored in `%APPDATA%/any2any`; remembered credentials use Windows DPAPI. The first launch can reuse saved development credentials without changing the old profiles. Typical destination/source API ports are `31310` for Anytwo and `31009` for Anytype.

## Known limitations

The applications have different data models. Notion formulas become static results. Buttons, text/background colors, reminders, history and some view or block formats may be adapted or omitted. Notion charts are not imported; grouped inline views may become lists. Compatible collection views preserve grouping, filters and sorting. Galleries preserve **Fit image** and pages use **side peek** unless the source explicitly supplies full-page opening. The app shows source-specific limitations and each report lists detected changes. See [Notion import details](docs/NOTION-IMPORT.en.md).

Some Anytype features are not yet available in Anytwo or work differently, preventing an identical migration. This affects colours (text, background, blocks, cells, callouts), types, local and global properties, file or image properties, bookmarks, discussions, mini-apps, and the Graph and Calendar collection layouts. Alignment within blocks and table cells, and advanced layouts with views inside callouts or columns, may not be preserved. File/image properties are replaced by their content at the start of the page when file retrieval is enabled. Global inline views are limited to a single Anytwo collection. They cannot stay inside block columns. Some dynamic filters and relation restrictions cannot be transferred. The importer skips built-in Anytype widgets, and Notion's public API does not expose its sidebar configuration. Anytype templates become native Anytwo templates with their properties, content and an unambiguous collection default. Anytype tables of contents use the native dynamic block on compatible Anytwo versions; nested tables of contents and Notion tables of contents remain static links. Compatible filters preserve AND/OR groups, single-select conditions and empty-value conditions. Relative dates and other advanced conditions are reported when they cannot be translated exactly. Underlining and some view layouts depend on the Anytwo version.

Anytype imports can be stopped and relaunched into the same space: local persistent identities reuse previously created objects, resume incomplete items and complete links across imports. There is no fixed 500-object ceiling. Detected manual changes are preserved and reported. This applies to imports recorded in the persistent journal; older copies are not matched by name alone. Interrupted Notion reads remain reusable in memory for 30 minutes, without persistent write resumption. There is no global rollback.

## About the project

This is an independent project and **is not officially affiliated with Anytype, Notion or Anytwo**. Any2Any is distributed under the [GNU GPLv3 license](LICENSE). Copyright (c) 2026 Shampra.

Detailed documentation: [Anytype import](docs/NOTES-TECHNIQUES.en.md), [Notion import](docs/NOTION-IMPORT.en.md) and [Notion connection/API](docs/NOTION-API.en.md). French and English editions of every guide are available. See the [changelog](CHANGELOG.md) for the release history.
