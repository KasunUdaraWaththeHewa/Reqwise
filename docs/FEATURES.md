# Reqwise features and roadmap

This is the single list of what Reqwise does today and what we could build next.

- `[x]` means done and in the app.
- `[ ]` means a potential feature that is not built yet.

Within each roadmap section, items are roughly in priority order. Priorities are suggestions, not commitments.

Items tagged with `(#n)` belong to GitHub issue n.

---

## GitHub issues status

All eight issues are still open. None of them has a description, so each was judged by its title against the code (December 2026).

| Issue | Title | Status | What is done | What is missing |
|---|---|---|---|---|
| #1 | Collection export and import compatible to Postman | Partly done | Import of top-level Postman requests (method, URL, headers, raw body) | Folders, auth, query params, variables and body modes on import; export to Postman v2.1 format |
| #2 | Integrating with Electron | Not started | Nothing | Desktop app build, packaging and auto-update |
| #3 | Environment variables for Dev, QA, Prod | Partly done | Global, workspace, collection and request variable scopes; secret values | Named environments with a switcher; per-environment values; import and export of environments |
| #4 | Scripts for using Reqwise in testing scenarios | Mostly done | Generated Node.js, cURL and Python scripts with a repeat-run scenario | Assertions included in generated scripts; whole-collection scripts; a command-line runner for CI |
| #5 | OpenAPI/Swagger support | Partly done | Import of OpenAPI JSON paths into a collection | YAML files; server URL as `{{baseUrl}}`; params, headers and example bodies; Swagger 2.0 host and base path; export to OpenAPI |
| #6 | Scheduled and automated API calls | Mostly done | Interval, max runs, stop on failure, run count; interval bug fixed | Keep running when another tab is open; a list of all schedules; failure notifications; run log |
| #7 | Improving UX in Reqwise | In progress | Step 1 cleanup (see "Fixes in the UI step 1 cleanup" below) | Steps 2 and 3 of the redesign (see "UI and UX redesign" below) |
| #8 | Simple version control for requests | Not started | Only response diffs against the previous run | Saved request versions, restore, diff between versions, named snapshots |

---

## Part 1: Current features (done)

### Request building
- [x] HTTP methods: GET, POST, PUT, PATCH, DELETE
- [x] URL editor with `{{variable}}` interpolation
- [x] Query params table: add, remove, enable/disable rows
- [x] Headers table: add, remove, enable/disable rows
- [x] Copy and paste params or headers as rows (tab-separated or `Key: Value`)
- [x] Body types: none, JSON, text, form data, x-www-form-urlencoded, multipart (key=value lines)
- [x] Format JSON body button
- [x] Auth: Bearer token, Basic auth, API key header (all support variables)
- [x] Per-request timeout, set in the request settings (gear) popover
- [x] Cancel a request in flight
- [x] Request name editing

### Environments and variables
- [x] Four variable scopes: global, workspace, collection, request (later scopes override earlier ones) (#3, partial)
- [x] Enable/disable individual variables
- [x] Mark variables as secret (value hidden)
- [x] Interpolation preview of the resolved URL

### Tests (assertions)
- [x] Status equals
- [x] Response time less than (ms)
- [x] JSON path exists
- [x] JSON path equals (`path=value`)
- [x] Body contains text
- [x] Body matches regex
- [x] Header equals (`Header=Value`)
- [x] Pass/fail results per request, with badges in the sidebar

### Response viewer
- [x] Status, time and size summary
- [x] Pretty view with line search
- [x] Raw view
- [x] Headers view
- [x] Copy body, copy headers, download response as JSON
- [x] Test results view
- [x] Diff against the previous response of the same request
- [x] Load test results view

### Performance and automation
- [x] Load testing: iterations, concurrency and delay; reports RPS, min, max, average, P50, P95 and P99
- [x] Scheduled automation: interval, max runs and stop on first failure, with run status and count (#6)
- [x] Collection runner: runs every request in a collection with its body, params, auth, variables and tests
- [x] Collection run reports (last 30)

### Code generation
- [x] Node.js fetch script, including a repeat-run scenario (#4)
- [x] cURL command
- [x] Python `requests` snippet

### Collections and workspace
- [x] Create collections
- [x] Add, duplicate and delete requests
- [x] Expand and collapse collections
- [x] Multiple open request tabs
- [x] Sidebar search by name or URL
- [x] Command palette (⌘/Ctrl+K) with keyboard navigation
- [x] Request history (last 50); click an entry to reopen its request; clear history
- [x] Import: Reqwise workspace JSON, Postman collection (top level, partial: #1), OpenAPI JSON (partial: #5), cURL command file
- [x] Export the whole workspace as JSON
- [x] Local-first persistence in IndexedDB, with migrations for older saved data
- [x] Empty workspace on first launch, with a "New request" action

### Keyboard shortcuts
- [x] ⌘/Ctrl+K: search requests
- [x] ⌘/Ctrl+Enter: send the active request
- [x] ⌘/Ctrl+S: save confirmation (changes are saved automatically)

### Layout and UI
- [x] Landing page with a link into the workspace
- [x] Slim top bar showing the current collection and request, a search button and a home link
- [x] Resizable sidebar, editor and response panes
- [x] Responsive layout: side by side on wide screens, stacked on narrow ones
- [x] Tab rows wrap, so every tool stays visible
- [x] Status bar showing save state, request and collection counts, scheduled requests and shortcuts
- [x] Labelled icon buttons (tooltips) in the sidebar
- [x] Dark theme
- [x] SPA routing on Vercel (deep links to `/reqwise` work)

### Fixes in the UI step 1 cleanup
- [x] Scheduled automation now waits for its interval and respects max runs
- [x] Collection runs and load tests now send exactly what Send sends
- [x] Deleting the open request no longer leaves a broken active tab
- [x] cURL files can be chosen in the import dialog
- [x] Collision-safe IDs for requests, collections, history and reports
- [x] Removed the hard-coded sample request (jsonplaceholder)
- [x] Removed duplicate header, logo, status and shortcut hints

---

## Part 2: Potential features

### UI and UX redesign (#7)
- [ ] **Module rail and side panel:** move Environment, History, Reports, Load, Automation and Script out of the tab rows into tool panels that open beside the request
- [ ] **Module registry:** each tool is one module that adds its own rail icon, panel, commands and Send menu items, so new features don't add tabs
- [ ] **Send split button:** Send ▾ with "Run as load test", "Schedule" and "Copy as cURL"
- [ ] **Command palette actions:** new request, switch environment, run collection, paste cURL, change layout, open any tool
- [ ] **Smart URL bar:** highlight `{{variables}}` as chips with their value on hover
- [ ] **Smart URL bar:** keep the URL query string and the Params table in sync both ways
- [ ] **Smart URL bar:** paste a cURL command into the URL bar to build the whole request
- [ ] **Collapsible request sections:** replace the editor tabs with one column of sections and a summary chip row; empty sections hidden behind "+ add"
- [ ] **Response receipt line:** one compact line for status, time, size and test results
- [ ] **Run timeline:** a small chart of recent runs; click a run to view it, or pick two to compare
- [ ] **Layout modes:** Split, Stacked and Focus, remembered per user
- [ ] **Monitors panel:** all scheduled requests in one place, still running when you switch tabs (#6)
- [ ] Light theme and a theme switcher (`next-themes` is already installed)
- [ ] Consistent styled checkboxes and switches instead of native inputs
- [ ] Onboarding hints on the empty workspace (import, paste cURL, shortcuts)

### Postman compatibility (#1)
- [ ] Import Postman folders as folders (needs folders in collections)
- [ ] Import Postman auth, query params, variables and body modes (JSON, form, urlencoded)
- [ ] Export a collection as Postman Collection v2.1
- [ ] Import and export Postman environment files

### OpenAPI and Swagger (#5)
- [ ] Import YAML specs as well as JSON
- [ ] Use the spec's server URL to set `{{baseUrl}}`
- [ ] Import path, query and header parameters
- [ ] Import example request bodies from the spec
- [ ] Support Swagger 2.0 `host` and `basePath`
- [ ] Group imported requests by tag into folders
- [ ] Export a collection as an OpenAPI spec

### Request version control (#8)
- [ ] Save a version each time a request is sent or changed (with a size limit)
- [ ] Version list per request with time and a short summary of what changed
- [ ] Diff between two versions (URL, headers, params, body, auth)
- [ ] Restore any earlier version
- [ ] Named snapshots, for example "before auth change"
- [ ] Export collections as plain files so they can live in a Git repository

### Request building
- [ ] Real file upload fields for multipart and form-data bodies
- [ ] Key/value table editor for form bodies instead of `key=value` text
- [ ] More HTTP methods: HEAD, OPTIONS
- [ ] OAuth 2.0 (client credentials, authorization code with PKCE) with token refresh
- [ ] Digest auth and AWS Signature v4
- [ ] Inherit auth from the collection
- [ ] Request description and notes (Markdown)
- [ ] Bulk edit mode for headers and params (plain text)
- [ ] Header name and value autocomplete

### Environments and variables
- [ ] Named environments (Dev, QA, Prod) with a switcher in the top bar (#3)
- [ ] Per-environment values for the same variable, with a side-by-side editor (#3)
- [ ] Import and export environments, including Postman environment files (#1, #3)
- [ ] Dynamic variables: `{{$timestamp}}`, `{{$uuid}}`, `{{$randomInt}}`
- [ ] Highlight undefined variables before sending
- [ ] Keep secret variables out of exports by default

### Scripting, tests and chaining
- [ ] Pre-request scripts (sandboxed JavaScript)
- [ ] Extract values from a response into variables, for example a login token
- [ ] Request chaining: run requests in order and pass data between them
- [ ] More assertions: JSON schema validation, array length, header exists, status in range
- [ ] Data-driven collection runs from a CSV or JSON file
- [ ] Collection runner options: iterations, delay, stop on failure, choose and reorder requests

### Response viewer
- [ ] Syntax highlighting and collapsible JSON tree
- [ ] JSONPath or jq filter instead of line search
- [ ] Line-level diff with added and removed lines highlighted
- [ ] Previews for HTML, images and PDF
- [ ] Cookies view
- [ ] Timing breakdown (DNS, connect, TLS, first byte) where the platform allows it
- [ ] Save a response as an example on the request

### Performance and monitoring
- [ ] Latency chart and error breakdown for load tests
- [ ] Ramp-up and duration-based load profiles
- [ ] Compare two load test runs
- [ ] Notifications when a monitor fails (browser notification, webhook) (#6)
- [ ] Run log for each schedule (time, status, duration, test results) (#6)
- [ ] Cron-style schedules, for example weekdays at 09:00 (#6)
- [ ] Run schedules in the background in the desktop app, even when the window is closed (#2, #6)
- [ ] Export run reports as HTML or JSON

### Collections and workspace
- [ ] Rename and delete collections (the store already supports delete)
- [ ] Folders inside collections (needed for Postman folders, #1)
- [ ] Drag and drop to reorder requests and move them between collections
- [ ] Pin and favourite requests
- [ ] Search and filter history; re-run from history
- [ ] Undo and redo for edits
- [ ] Export a single collection (Reqwise JSON)
- [ ] Multiple workspaces

### Code generation
- [ ] More languages: JavaScript (axios), Go, Java, C#, PHP, Ruby, HTTPie
- [ ] One code view with a language picker instead of three boxes
- [ ] Include a request's assertions in the generated Node.js script (#4)
- [ ] Generate one script for a whole collection run (#4)
- [ ] Generate a runnable test file (for example Vitest or Jest) from a request's assertions (#4)
- [ ] Command-line runner for collections, for use in CI pipelines (#4)

### New protocols
- [ ] GraphQL: query editor, variables, schema introspection
- [ ] WebSocket client
- [ ] Server-sent events (SSE)
- [ ] gRPC (needs a desktop or proxy build)

### Platform and collaboration
- [ ] CORS-free requests through an optional local proxy, browser extension or desktop app (browsers block many cross-origin APIs today)
- [ ] Desktop app with Electron (#2)
- [ ] Desktop: requests without browser CORS limits (#2)
- [ ] Desktop: open and save workspaces as local files (#2, #8)
- [ ] Desktop: installers and auto-update for Windows, macOS and Linux (#2)
- [ ] Installable PWA with offline support
- [ ] Mock server from saved examples
- [ ] Sync and share collections through Git or a cloud workspace
- [ ] Team comments on requests

### Engineering quality
- [ ] Unit tests for the request builder, assertions, import/export and the store
- [ ] End-to-end tests for core flows (send, collection run, automation, import)
- [ ] Fix the existing lint errors (`any` types in import/export, store and sidebar)
- [ ] Split `RequestEditor.tsx` (about 1000 lines) into smaller components
- [ ] Remove unused shadcn components and dependencies to shrink the bundle
- [ ] Accessibility pass: labels, focus order, keyboard-only use, contrast
