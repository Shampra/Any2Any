# Anytype to Anytwo import

**[Français](NOTES-TECHNIQUES.fr.md) · [English](NOTES-TECHNIQUES.en.md)**

Any2Any reads the local Anytype v2 API and writes into Anytwo through the shared destination engine. The common application offers Anytype or Notion at startup. The [Notion guide](NOTION-IMPORT.en.md) describes the other source.

## Connection and launch

The standalone Windows archive launches with `Any2Any.exe`. The source version requires Python 3.10 or later and launches with `demarrer.bat` or `python app/server.py`. The interface listens on `127.0.0.1`, starting at port `8766`.

Anytype and Anytwo must be open. Anytype normally uses port `31009`, with a key obtained by pairing. The API status button lets you check or change the accesses. The Anytwo port is detected automatically when possible, with `31310` as the usual port.

The common profile's settings and reports are kept in `%APPDATA%/any2any` on Windows. Memorised secrets are protected by Windows DPAPI. Development profiles use their own directories. The `--demo` mode explores both sources with fictitious data and disables real imports.

## Selection and destination

The user can choose a space, a collection, types or objects. The linked-items option adds the references reachable in the same space, including inline-view documents whose filters are evaluable. For a whole space, this option is disabled in the interface. The report gives the reason for every inclusion.

The destination is an existing space or a new space. Source collections become Anytwo collections, with their supertags and their properties. A type collection is a fallback for objects that have properties and belong to no imported collection, or when a per-type destination is explicitly chosen.

Pages are created before their links are rebuilt. Links to a collection target the collection directly. Collections referenced by a view can also be taken over when they are archived on the Anytype side. Their views stay limited to the scope of the objects actually imported.

## Content and properties

Formatted text, headings, empty paragraphs, lists, checkboxes, toggles, quotes, callouts, code, equations, tables and columns are converted according to the capabilities of the Anytwo client. Images, files, audio players and YouTube videos use the compatible native formats. Mentions become inline links and internal links are remapped to the new identifiers.

Text, number, boolean, date, select and compatible relation properties are transferred into the target collections. Options and their colours are read from the source vocabulary. A date containing a time stays datetime even when the source metadata declares a plain date. Columns without values declared by the type are also created, except non-portable file/image properties.

File/image properties become content at the top of the page, under their label, when file retrieval is enabled. They do not create replacement text columns. File names are looked up in their metadata. One file is reused between pages, and an existing file is reused only after checking the normalised name, the size and the content.

Templates of the imported types and those referenced by collection views become native Anytwo templates. Their content, icon and properties are taken over. The active view's default takes priority over the type default. Conflicting defaults and differences with an existing target default are reported.

Top-level tables of contents use the native dynamic block when the Anytwo version allows it. Nested tables of contents move after their enclosing block to preserve the native dynamic component; the report flags the relocation.

## Views and widgets

Compatible table, list, gallery and kanban layouts are taken over. Nested AND/OR filters, simple comparisons, selections, empty-value conditions and compatible text comparisons are remapped with the properties, options and references. Sorts, groups, visible properties and column order are applied when their configuration is transferable. An incompatible active view is reported.

An inline view must rest on a single Anytwo collection. Several views can reuse that collection with their own configurations. Compatible Anytwo versions accept inline tables and kanbans; older clients may need a list adaptation. An advanced layout, notably a view inside a callout or a column, may lose its location or its presentation.

Anytype widgets based on an imported page or collection are added to the shared Overview, in source order. Link mode stays Link and the other modes use Views. System sections and widgets are ignored. Target duplicates between shared and personal widgets are avoided.

## Chats, limits and report

Chats and discussions are excluded from ordinary imports. The chat archive option creates one page per chat exposed by the space API, with authors, dates, replies, reactions and attachments according to the files option. Object discussions absent from this list are not discovered separately.

Some features are absent from Anytwo or have a different model. This concerns text, background, block, cell and callout colours, types, local/global property scope, file/image properties, enriched bookmarks, discussions, mini-apps and the Graph/Calendar layouts. Alignment and some block compositions are not preserved. Relative dates, custom sorts, out-of-scope relation restrictions and other non-transferable conditions are reported.

Anytype imports no longer have a fixed 500-object ceiling. “Stop and resume later” requests a server-side stop between operations; an already submitted request completes before its result is checkpointed. Relaunching into the same space reuses known identities even after the application restarts. The 100 MiB per-file limit remains. Simulation is read-only and has no fixed object ceiling. Resumption is neither continuous synchronization nor global undo.

The JSON report contains the source/target mappings, the views, the archived settings, the file transfers, the adaptations and the errors. It may contain source content. It is saved in the active profile.

The [fidelity details](IMPORT-FIDELITE.en.md) specify the conversions and limits. The [bilingual changelog](../CHANGELOG.md) describes the published and upcoming changes.

## Anytype resume journal

The active profile contains `imports.sqlite3` and its `imports.lock` lock. The journal stores created spaces, objects, collections, identified properties, view hosts and reusable files. Identities are separated by source space, Anytwo account and destination space. Destination IDs are verified before reuse. Creations and their returned IDs are recorded durably; two processes cannot use the same journal concurrently.

Successful document reads before a stop are retained to resume the same selection. After completion without errors, a new import reads the source again. Keep the source stable while resuming an interrupted import. Completed unchanged objects are reused; incomplete items and previously unresolved links are retried when their targets become available. Incompatible view definitions remain reported as before: they are not replaced with static result lists.

Before rewriting a known page, the importer compares its content and properties with the recorded state. Detected manual changes prevent that rewrite and appear in the report. Modified collection views are also preserved. This does not automatically merge concurrent edits.

The creation API has no documented idempotency key. If a creation response is lost, the importer retains an uncertain intent and refuses to blindly create another copy. This case requires destination verification. Imports predating this journal are not associated automatically, and deleting the journal loses the identities.

The journal contains source and destination content snapshots, but no connection tokens. It remains private and outside distributed archives. Back up the profile while the application is closed to include any SQLite sidecar files. Notion resumption remains separate and is not extended by this change.

Creations with uncertain outcomes are listed in `resume.uncertain` and the displayed report, including unresolved space creations. For pages and view hosts, a complete lookup can find a recent empty creation matching the original request. One unchanged match is recorded and the import continues. No result authorizes one immediate retry per creation call, without an extra waiting period. Failed or incomplete lookups and modified or multiple candidates remain unresolved. Spaces, collections, properties and files do not receive this new automatic recovery. An Anytwo connection refusal stops the batch and leaves no uncertain intent for a request that was not sent; a timeout remains uncertain.

The interface loads resources locally, including the Anytype logo. A content security policy restricts resources to the same origin; the server rejects hostnames other than its loopback addresses with the correct port. The existing origin check remains active.

## Local privacy and explicit cleanup

The Anytype remembering preference applies to pairing and manual keys. Existing profiles keep their preference. Settings, reports and journal files are private from creation (directories 700 and files 600 on POSIX; inherited profile permissions on Windows). Protection failures stop the write.

Reports and settings offer deletion of the Anytype journal and SQLite companion files for all imports in the active profile. Nothing is deleted automatically; confirmation is required, with an incomplete-import warning. Reports, authorizations and Anytwo documents are retained. Resume mappings are lost, so a later import can create duplicates. Cleanup is refused during imports, including imports in another instance. The lock file is retained to keep a reliable shared lock.
