# Reqwise features and roadmap

This is the single list of what Reqwise does today and what we could build next.

- `[x]` means done and in the app.
- `[ ]` means a potential feature that is not built yet.

Within each roadmap section, items are roughly in priority order. Priorities are suggestions, not commitments.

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
- [x] Four variable scopes: global, workspace, collection, request (later scopes override earlier ones)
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
- [x] Scheduled automation: interval, max runs and stop on first failure, with run status and count
- [x] Collection runner: runs every request in a collection with its body, params, auth, variables and tests
- [x] Collection run reports (last 30)

### Code generation
- [x] Node.js fetch script, including a repeat-run scenario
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
- [x] Import: Reqwise workspace JSON, Postman collection, OpenAPI spec, cURL command file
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

### UI and UX redesign (from the UI rethink proposal)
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
- [ ] **Monitors panel:** all scheduled requests in one place, still running when you switch tabs
- [ ] Light theme and a theme switcher (`next-themes` is already installed)
- [ ] Consistent styled checkboxes and switches instead of native inputs
- [ ] Onboarding hints on the empty workspace (import, paste cURL, shortcuts)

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
- [ ] Named environments (Dev, Staging, Prod) with a switcher in the top bar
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
- [ ] Notifications when a monitor fails (browser notification, webhook)
- [ ] Export run reports as HTML or JSON

### Collections and workspace
- [ ] Rename and delete collections (the store already supports delete)
- [ ] Folders inside collections
- [ ] Drag and drop to reorder requests and move them between collections
- [ ] Pin and favourite requests
- [ ] Search and filter history; re-run from history
- [ ] Undo and redo for edits
- [ ] Export a single collection as a Postman collection or OpenAPI
- [ ] Multiple workspaces

### Code generation
- [ ] More languages: JavaScript (axios), Go, Java, C#, PHP, Ruby, HTTPie
- [ ] One code view with a language picker instead of three boxes
- [ ] Generate a runnable test file (for example Vitest or Jest) from a request's assertions

### New protocols
- [ ] GraphQL: query editor, variables, schema introspection
- [ ] WebSocket client
- [ ] Server-sent events (SSE)
- [ ] gRPC (needs a desktop or proxy build)

### Platform and collaboration
- [ ] CORS-free requests through an optional local proxy, browser extension or desktop app (browsers block many cross-origin APIs today)
- [ ] Desktop app (Tauri or Electron)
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
