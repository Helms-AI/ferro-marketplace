# Ferro Desktop

Use native accessibility to inspect Mac applications, search accessible web pages and act on selected controls. The launcher supports Apple Silicon Macs and experimental Linux ARM64 desktops. The universal plugin includes manifests for Claude Code, Codex, Cursor, Antigravity and Agent Plugins clients. No runtime download or compiler is required.

In Claude Code, run `/plugin marketplace add Helms-AI/ferro-marketplace` followed by `/plugin install ferro-desktop@ferro`. In Codex, run `codex plugin marketplace add Helms-AI/ferro-marketplace` followed by `codex plugin add ferro-desktop@ferro`.

On Windows x64, use the bundled native executable from the plugin directory.

~~~powershell
.\runtime\ferro-desktop-windows-x86_64.exe help --json
.\runtime\ferro-desktop-windows-x86_64.exe list-apps
.\runtime\ferro-desktop-windows-x86_64.exe list-windows --app notepad.exe
~~~

For a native Windows MCP client, use `mcp.windows.json` with the plugin
directory as the working directory. If your client uses a different working
directory, set the command to the absolute path of the executable with
`mcp` as its single argument. The default shell launchers target macOS and
Linux. On Windows, start with `desktop_list_apps` and `desktop_list_windows`.
Confirm the executable name, PID, process instance, title and window ID.
Pass `app` and `window_id` to `desktop_snapshot` or `desktop_find`.

Use repeated `--state` flags to narrow a search. For example,
`--role checkbox --state checked --state disabled=false` finds checked
boxes without the disabled flag. In MCP pass
`"states": ["checked", "disabled=false"]`. All conditions must match.
Use `--count` to check how many match without replacing current references.
A negative condition tests whether a flag is absent. A provider that
omits a state cannot confirm its opposite.

Use `--timeout-ms` on `snapshot` or `find`, or pass `timeout_ms`
to their MCP tools. The defaults are 3000 ms for snapshots and 5000 ms
for searches. Zero requests an immediate timeout. The maximum is
86400000 ms. A timeout discards the candidate tree. An outstanding
accessibility call can delay the response.

~~~powershell
$driver = ".\runtime\ferro-desktop-windows-x86_64.exe"
& $driver snapshot --app msedge.exe --window-id $windowId --include-bounds --max-depth 40
& $driver find --app msedge.exe --window-id $windowId --role link --name "Open receipt" --exact --first
~~~

Set `$windowId` to the verified ID before running these examples. UI Automation
reads accessible controls in one window. Inspect `data.complete` and increase
the depth if the tree stops before the page. Prefer role and name together
when a link and its text have the same name. Use `--count` to disambiguate
matches. Searching can read non-password field contents.

Use the same session for CLI and MCP reads. For example, after checking
the window ID, read the live rectangle of the review link.

~~~powershell
$reply = & $driver --session review find --app msedge.exe --window-id $windowId --role link --name "Open receipt" --exact --first | ConvertFrom-Json
if ($reply.ok -and $reply.data.match.ref_id) {
    $target = $reply.data.match.ref_id
    & $driver --session review get $target --property bounds
    & $driver --session review is $target --property enabled
}
~~~

Pass `--session review mcp` to the server for interoperability, or set
`FERRO_DESKTOP_SESSION`. Use `desktop_get` and `desktop_is` with `ref_id` and
`property`. Check `data.live` for bounds and `data.applicable` for states.
An unnamed server keeps its own references in memory. The CLI default
and named sessions save identity digests and window, process and snapshot
metadata under the volatile current-user registry key
`HKCU\Software\FerroDesktopSessions`. No field contents are saved.
Use `get REF` for text and `is REF` for visibility. Both commands accept
`--property` before or after the reference, including `get --property=role REF`.
Check applicability before interpreting a state result.

References expire after 15 minutes. A complete snapshot or non-count
search replaces the previous record for that session. Refresh on
`STALE_REF` or `SNAPSHOT_NOT_FOUND`. For a confirmed, writable text field in
that session, use `set-value REF VALUE` or `clear REF`. The MCP equivalents
are `desktop_set_value` with `ref_id` and `value`, and `desktop_clear` with
`ref_id` alone. Use test data and keep secrets out of arguments. The
provider can focus the field. No typing or clipboard fallback is used.
Field edits wait up to 5000 ms for enablement by default. Override this
with `--timeout-ms 500` or MCP `timeout_ms`. Zero checks once.
Use `set-value REF -- --timeout-ms=10` to enter the literal text
`--timeout-ms=10`. Clearing always writes an empty string.

For CLI input from a pipe or redirected file, use `set-value REF --stdin`.
Send up to 128 KiB of UTF-8 without NUL bytes. Empty input clears the field.
The driver reads through EOF before attempting the edit. Use
`set-value REF -- --stdin` to enter the flag itself.

Check `data.disposition.delivery` and verify the application outcome
separately. A matching field value cannot confirm that the app saved
the change. If delivery is uncertain, inspect the field before deciding
whether another action is appropriate. For a visible, enabled checkbox, inspect
`is REF --property checked` and confirm `data.applicable`. Choose
`check REF` or `uncheck REF` for an explicit target. Use `toggle REF`
only when inversion is intended. MCP accepts `ref_id` on `desktop_check`,
`desktop_uncheck` and `desktop_toggle`. Use the same session throughout.
Pass `--timeout-ms 1500` or MCP `timeout_ms` to wait for a disabled
checkbox to become enabled. Zero checks once. The default wait is
5000 ms. Only a confirmed pre-delivery disabled
state permits another attempt.

Read `data.post_state`, `data.steps` and `data.disposition`. An already
satisfied request skips delivery. Three-state controls can produce two
application events. Refresh state after a failure and never replay an
uncertain toggle.

On Windows and Linux, check `is REF --property expanded` first.
When `data.applicable` is true, use `expand REF` or `collapse REF`.
The MCP tools `desktop_expand` and `desktop_collapse` take `ref_id` and
optional `timeout_ms`. The CLI accepts `--timeout-ms 500`. The default
enablement wait is 5000 ms. A disabled disclosure returns ACTION_FAILED
when checked once at zero and TIMEOUT when a positive wait expires.
A popup can take
focus. Read `data.post_state` and `data.disposition`. An already satisfied
request skips delivery. Never replay a request with uncertain delivery.

Use `click REF` or `desktop_click` with `ref_id` on an enabled, visible
button or link. This requests a semantic action without moving the pointer.
To wait for enablement, pass `--timeout-ms 1500` or MCP `timeout_ms`.
Zero checks once. The default wait for enablement is 5000 ms.
If a control stays disabled, inspect the failed check under
`error.details.last_report.report.checks` and refresh the snapshot
before retrying. With a zero budget, read `error.details.checks` directly.
A click can navigate or open a window. A successful call reports
`delivered_unverified`. Check the resulting title or take a new snapshot
before continuing. Never automatically replay the action.

Keyboard focus can bring another window forward. With the user's permission,
run `--session review --headed focus REF` or start the server with
`--session review --headed mcp` and call `desktop_focus` with `ref_id`.
The default server denies focus changes. A tool call cannot override the
process policy. Inspect `data.steps` for verified focus. Windows physical
pointer input, typing, screen capture and embedded libraries remain open.

On Linux ARM64, use AT-SPI 2, GLib, GObject, libX11, libxcb, libXrandr, libXtst, libXext, libsqlite3.so.0, Cairo and zlib in the logged-in desktop. Check desktop_version and tools/list or run `./runtime/ferro-desktop help --json`. Use desktop_list_apps then desktop_list_windows. Check the PID and title, and pass the selected id as window_id to desktop_snapshot or desktop_find. If a window closes, discover its replacement before retrying. Use desktop_find to search by role, name or text. Confirm the ancestor path before acting. Count-only queries preserve existing references. Other complete searches replace them and can include editable values. In Firefox ESR check the window title and locate the intended webarea before acting. Choose links or buttons that advertise Click. Use desktop_check or desktop_uncheck for a specific checkbox state. Only use desktop_toggle to invert it once. Never replay an uncertain action. Inspect checked, enabled and editable states with desktop_is. Pass a current reference to desktop_click, desktop_set_value or desktop_clear. Verify the outcome before continuing. Use desktop_get for authorized reads. Never automatically repeat an uncertain action. Focus changes require explicit authorization and --headed. CLI and MCP share the latest complete snapshot for 15 minutes with --session NAME. Anonymous MCP references stay on one connection.

On Windows x64, run `list-displays` or call `desktop_list_displays`
without arguments. Inspect `data[]` for monitor IDs, primary status,
physical pixel bounds and scale (effective DPI divided by 96). Origins
can be negative. Refresh the list after a monitor or scale change.
The command reads geometry without capturing the screen.

To scroll by an amount on macOS, choose a `scrollarea` reference that
advertises `Scroll`. Run `scroll REF --direction down --amount 3` or call
`desktop_scroll` with `ref_id` and optional `direction`, `amount` and
`timeout_ms`. Directions are up, down, left and right. Defaults are down,
three units and 5000 ms of preflight. Use 1 to 1000 units. The embedded
action is `AD_ACTION_KIND_SCROLL` with `scroll.direction` and `scroll.amount`.
At a viewport edge the action may be accepted without observed movement.
If delivery is unverified, inspect fresh bounds before deciding to retry.

On macOS, use `scroll-to REF --timeout-ms 3000` or call
`desktop_scroll_to` with `ref_id` and optional `timeout_ms` in the same
session as the snapshot. The preflight budget defaults to 5000 ms.
Zero checks immediately. The embedded action is `AD_ACTION_KIND_SCROLL_TO`.
Accessibility must already be available. Ferro uses AXScrollToVisible
or the enclosing scroll area's accessible scrollbars and page actions.
It checks live clipping bounds without moving the pointer or clicking.
Look for `scroll_to_visible_verified` in `data.steps`. If verification
fails after delivery, refresh the snapshot before deciding whether to retry.

On Windows, choose the viewport whose snapshot advertises `Scroll`. Run
`scroll REF --direction down --amount 3` or call `desktop_scroll` with
`ref_id` in the same session. Directions are up, down, left and right.
Each unit is a small UI Automation step. The defaults are down, three steps
and a 5000 ms timeout. Use 1 to 1000 steps and set `--timeout-ms` or
`timeout_ms` to bound new attempts. A native call in progress can finish later.

A background WPF viewport can take focus. Use `--headed` before the command
or `mcp` only when activation is allowed. Check `data.steps[0].verified` for
a changed scroll percentage or bounds. At an edge, delivery may have no
visible effect. On partial delivery check `error.details.completed_steps`
and refresh the viewport before deciding whether to continue.

On Windows, use `scroll-to REF --timeout-ms 3000` or call
`desktop_scroll_to` with `ref_id` and optional `timeout_ms`. Use the same
named session as the original snapshot or search. Check `data.steps` and
`data.disposition`. The driver prefers UI Automation ScrollIntoView.
If the control lacks that pattern, it looks for a scrolling ancestor
in the same process and adjusts its scroll percentage. A fully visible
target can skip that adjustment. WPF can activate the window during
a scroll. If the window is in the background, use `--headed scroll-to`
or start `--headed mcp` only with permission to activate it. Refresh
bounds after scrolling and inspect the page before retrying an uncertain
delivery.

On Linux X11, start `--headed mcp` with permission to show the blue
screen rim throughout the session, including idle time. For authorized
physical movement, call `desktop_mouse_move` with `xy` as a string or run
`--headed mouse-move --xy 420,300`. Use X11 root pixels. The pointer and
halo glide together. Check the verified whole-pixel position at `data.x`
and `data.y`. A button press, unexpected motion or a modifier can interrupt
the glide. Do not automatically retry interrupted input. The CLI holds
the glow for at least five seconds. Requires XTEST and Shape 1.1 with
24-bit color. Wayland physical input is unsupported.

On Linux X11, prefer `scroll-to` to reveal a specific control through AT-SPI.
For physical wheel input, confirm that the intended viewport is active,
uncovered and advertises `Scroll`. Use the same session to find a
`scrollarea` and run `--headed scroll REF --direction down --amount 3`.
For MCP, start `--headed mcp` and call `desktop_scroll` with `ref_id`.
The optional arguments are `direction` (up, down, left or right), `amount`
(1 to 1000 notches) and `timeout_ms` (default 5000).

This moves the system pointer to the center and can change focus. Only
enable headed input with permission. XTEST and Shape 1.1 with 24-bit color
are required. The blue pointer halo and screen border remain for at least
five seconds. Allow time for that feedback in addition to the input budget.
A successful delivery is unverified. Inspect the viewport before continuing.
If interrupted, check `error.details.physical_delivery_started` and
`delivered_clicks`. Do not replay a partially delivered request.
Wayland sessions do not offer this physical route.

On Linux, reveal a control with `scroll-to REF --timeout-ms 2500` or call
`desktop_scroll_to` with `ref_id` and optional `timeout_ms`. Obtain a
qualified reference from `snapshot` or `find`. Use the same named session
to switch between CLI and MCP. Already visible targets return `skipped`.
The driver uses AT-SPI without clicking, moving the pointer or requesting
keyboard focus. If a viewport crosses the edge of a display, bring it
fully on-screen before retrying. Check fresh bounds after scrolling.
If delivery is uncertain, inspect the page before sending another action.

On Linux X11 with RandR 1.5, use `list-displays` or call
`desktop_list_displays` without arguments. Read `data[]` for monitor IDs,
primary status and pixel bounds. The scale field defaults to 1. Verify
scaling separately before converting coordinates. Native Wayland display
inventory is unavailable. Listing monitors does not capture pixels.

On Windows and Linux, run `list-surfaces [--app NAME]` or call
`desktop_list_surfaces` with an optional `app`. Omit it for the focused app.
Check the PID before acting. A sheet can share its window ID. Windows also
reports focus, and Linux associates open menus with the owning window.
Treat `unclassified` as unknown. Listing preserves existing references.
Refresh the snapshot after navigation before choosing a new target.

On Windows and Linux, use `wait 200` for a fixed delay or
`wait --app NAME --text Ready --timeout 5000` to poll accessible content.
Add `--count 0` to wait for absence. Use `--window TITLE` instead of
`--text` for a title substring. In MCP use `desktop_wait` with `ms` or
with `app`, one of `text` and `window`, optional `timeout` and an optional
exact `count` for text. A successful text wait replaces session references,
even for zero matches. Use a non-null `data.ref` from the new snapshot.
Timeout leaves the previous snapshot in place.

To check current state, use `wait --app NAME --menu --timeout 3000`
or `--menu-closed`. In MCP pass `menu: true` or `menu_closed: true` to
`desktop_wait`. Prefer an explicit app to avoid ambiguity about focus.
To observe a change, start `wait --app NAME --event surface-appeared`
or `--event surface-dismissed` before the action. Inspect
`data.event.surface` for `menu` or `sheet`. An existing dialog does
not count as a new appearance. A closed menu does not imply a closed dialog.

Start an event wait before the change. For example, run
`wait --event window-opened --app NAME --window "Export" --timeout 5000`.
Other shared events are `app-launched`, `app-terminated`, `window-opened`,
`window-closed` and `focus-changed`. In MCP pass `event`, optional `app`
and `timeout` to `desktop_wait`. Window and focus events also accept
`window_id` and an exact `window` title. Check `data.target_unresolved`
before claiming a close or exit. It means the app was already absent.
A rename alone does not open or close a window. For `window-closed`,
the title filter and reported title use the first observation of that
window during the wait, including windows that appear after the wait starts.
Event waits retry temporary read failures within the original deadline.
A failed read cannot establish a baseline or prove a dismissal. Check
`error.details.last_error` on timeout for the last transient failure.
Permission denials and explicit retry refusals stop the wait. No action is replayed.
Polling may miss brief transitions. A timeout cannot prove nothing happened.

Use `wait --element "$REF" --predicate enabled --timeout 3000` in the
same session to observe a control without sending input. MCP accepts
`element`, `predicate` and `timeout`. The default predicate is `exists`.
Use `visible` for visibility, `value` with `--value TEXT` for exact field
contents, or `actionable` with `--action click|set-value|clear` for a
read-only capability check. A successful probe does not guarantee later
delivery. Windows and Linux cannot deliver `type`. Value replies omit
contents, but the caller's command line and logs can expose the argument.
Keep secrets out of wait requests. Refresh stale references before retrying.

Refresh Linux references created before 0.35.0. A page title change
alone no longer invalidates a reference. The process instance, window
and target accessibility paths, position in the reference list, role
and name must still match. Take a new snapshot after navigation.

To inspect a Linux reference after layout changes, run `get REF --property bounds`.
Use the screen rectangle only when `data.live` is true. Read current flags with
`get REF --property states`. For a specific condition, use `is REF --property expanded`
or `is REF --property selected`. Check `data.applicable` before using `data.result`.
In MCP, pass the same property and `ref_id` to `desktop_get` or `desktop_is`.

On macOS, `get REF` returns readable text. A blank text field falls
back to its accessible name, or null if it has no name. Use
`get REF --property value` to verify the exact contents after editing,
including empty strings and spaces. If the system accepts a write
but the contents do not match, Ferro reports `delivered_unverified`.
Inspect the current state before deciding what to do. Never replay
that write automatically.

For a shorter Linux tree, try `snapshot --app NAME --max-depth 2 --include-bounds`.
The window is level 0. Unnamed layout groups can share a level with their children.
A node with `children_count` has more content. Increase the depth to inspect it.
Use `--skeleton` to cap depth at 3, `--interactive-only` or `-i` to omit passive
leaves and `--compact` to collapse redundant layout groups. Screen bounds may
be absent. Check `available_actions` before acting. A collapsed group can have
a read-only reference. For `desktop_snapshot`, pass an integer `max_depth`
(0–50) and booleans `include_bounds`, `interactive_only`, `compact` and `skeleton`.

The remaining examples apply to macOS. Run the bundled CLI from the plugin directory.

~~~sh
./runtime/ferro-desktop --help
./runtime/ferro-desktop help find --json
./runtime/ferro-desktop help call get_window_state --json
./runtime/ferro-desktop version
./runtime/ferro-desktop permissions
./runtime/ferro-desktop list-windows --app "$app"
./runtime/ferro-desktop list-surfaces --app "$app"
./runtime/ferro-desktop find --app "$app" --window-id "$window" --role checkbox
~~~

Use `help --all` for the expanded manual or `help --json` for the complete catalog. Each JSON entry maps CLI usage and example arguments to its MCP input schema when applicable. Replace all example targets with verified live values. Inspect possible UI changes and capture scope before running anything.

For repeated labels, find a named group and pass its reference to `find --root "$section" --role link` or `snapshot --root "$section" --include-bounds`. MCP uses `root` in place of `app` and `window_id`. Named groups are read-only.

For a standalone MCP client, launch the absolute path to runtime/ferro-desktop with the argument mcp and use stdio. The MCP server runs with its host’s permissions. Only connect trusted clients. Accessibility access is needed for control operations. Screen Recording access can affect window title availability. No command requests grants.

Use the same --session NAME on both processes for a deliberate CLI and MCP handoff. Named sessions and CLI snapshots use a per-user reference cache with 15-minute expiry. A session name is not an authorization credential. Check the outcome before retrying an action.

This is an early macOS build. WebKit fixture tests exercise form submission and navigation. Other browsers and providers still require verification. See the [source and full command table](https://github.com/Helms-AI/ferro-desktop) and [parity inventory](https://github.com/Helms-AI/ferro-desktop/blob/main/docs/parity.md).

For Cua-style window discovery use `list_windows` with a positive `pid` or an `app` filter and optional `on_screen_only`. Without filters it can disclose titles across applications. For Cua-style installed and running app discovery, use `list_apps` or `./runtime/ferro-desktop call list_apps '{}'`. This lists application paths across the desktop. Use `desktop_list_apps` with an app filter for narrower running-app queries. Use `desktop_list_windows` for the qualified window IDs used by other Ferro tools.

Use `./runtime/ferro-desktop list-displays` for active displays in points. For the main display or pointer position, pass `{"metadata_only":"display"}` or `{"metadata_only":"pointer"}` to `get_desktop_state`. These calls take no screenshot.

Use `move-window` and `resize-window` with a string `--window-id` from
`list-windows`. Both accept `--app`. If you omit both selectors, Ferro
checks the focused application. It refuses ambiguous matches. Use
`--x=-100` for a negative coordinate. The equivalent MCP tools are
`desktop_move_window` and `desktop_resize_window`.

On macOS, Windows and Linux, `list-windows` can return titles from
other applications. Prefer `--app NAME` for a scoped query. The default
deadline is 5000 milliseconds. Use `--timeout-ms` on the CLI or
`timeout_ms` in MCP. Zero requests an immediate timeout. The maximum
is 86400000 milliseconds. A timed-out inventory returns no partial list.
The same deadlines apply to `list-apps` and `desktop_list_apps`. A slow
native call may delay the timeout response. On macOS, an invalid AppKit
process ID sets `complete` to false. The `skipped` array gives the field, signed
process ID and original index, even with an app filter.

On X11, a foreground accessibility frame without a window manager's
client list can return `ACTION_NOT_SUPPORTED` with
`native_window_unproven`. Use a managed X11 session for accessibility
inventory. The Cua-style `list_windows` query can still inspect the X11
tree. Its native IDs belong to a separate interface.

On macOS, `list-windows --app NAME` includes minimized windows. Read
`visible` and `minimized` separately. An off-screen window can still
have an accessibility record. Use the string ID with `restore` to
bring a minimized window back. `maximize` fits a window to the usable area of its display.
Save the original bounds if you want to undo that resize. The MCP tools
are `desktop_minimize`, `desktop_restore` and `desktop_maximize`.

From C, pass the record from `ad_list_windows_exact` and the matching
`AdWindowOp` to `ad_window_op_exact`. Keep the list alive until the
operation returns. Retain the original record for restoring a minimized
window and release the list with `ad_exact_window_list_free`.

For an element, use `focus REF --timeout-ms 150` or
`desktop_focus` with `ref_id` and `timeout_ms`. Start with `--headed` on
Linux and Windows. The default is 5000 ms. Zero requests a single
attempt. Native calls and verification may outlast the budget. On Linux
an accepted focus request can leave the control unfocused. Check
`data.disposition.delivery` and read `is REF --property focused` before
typing. Never replay an unverified request automatically.

On macOS, Windows and managed X11, run `focus-window --app "$APP" --title "$TITLE"` or pass
`app` and `title` to `desktop_focus_window`. A title is a case-sensitive
substring. An explicit `--window-id` takes precedence over the title.
If multiple windows match, use the candidate IDs to narrow your request.
Read `data.focused` for the window confirmed after activation.
Windows can deny a foreground request. On Linux the visible AT-SPI
window must match exactly one X11 client by process and title. Wayland
and unmanaged X11 are unsupported. If focus cannot be confirmed after
a request, check the active window before taking another action.

On macOS, call `ad_focus_window_exact(adapter, window)` with a live
record from the same list to bring a window to the front. This changes
keyboard focus. A successful call verifies the foreground application
and its main, focused window. If verification fails, inspect the delivery
status and refresh the window list before deciding whether to retry.

Use `call bring_to_front` or MCP `bring_to_front` to leave a window
in front. Supply the numeric `pid` and `window_id` from one `list_windows`
row. On macOS, a PID alone must identify one eligible window.
Ferro can restore a minimized window by exact ID. It checks accessibility
focus and window order on the target display. Check `activated` and
`front_window_id` before sending input. Inspect the current foreground
after a failure because focus may have changed.

On Windows, use `call set_window_frame` or MCP `set_window_frame` with
the numeric `pid` and `window_id` from `list_windows`. Supply `x`, `y`,
`width` and `height` for the visible frame in desktop pixels. Restore
minimized or maximized windows first. Check `effect` and refresh
`list_windows` before retrying an uncertain result.

For X11 window placement, pass the numeric `pid` and `window_id`
from `list_windows` plus `x`, `y`, `width` and `height` to
`call set_window_frame` or the `set_window_frame` MCP tool.
Coordinates round to whole pixels. A window manager can reject or
adjust the requested frame. Check `effect` and the actual bounds
before proceeding. Wayland and windows without an advertised process
ID are unsupported.

For Cua-style placement on macOS, pass `pid`, `window_id`, `x`, `y`,
`width` and `height` to `call set_window_frame` or the MCP tool
`set_window_frame`. Use the coordinates and IDs from `list_windows`.
This changes the live window. A confirmed result allows a difference
of up to two points per component. If verification fails, inspect the
current frame before deciding whether to try again.

For a raw macOS accessibility tree, pass a window from
`ad_list_windows_exact`, an `AdTreeOptions` value and an empty `AdNodeTree`
to `ad_get_tree_exact`. Start with `AD_SNAPSHOT_SURFACE_WINDOW` and
`max_depth` of 12. Read the root at index zero. Each node's children
occupy `child_count` consecutive slots starting at `child_start`.
The tree owns all strings and arrays. Call `ad_free_tree` when done.
Use `ad_snapshot` when you need actionable references.

On macOS arm64, use `ad_is_exact` to check `enabled`, `disabled`,
`focused` or `selected` in a window from `ad_list_windows_exact`.
Keep the window list alive during the call. Zero-initialize `AdFindQuery`,
set `control.version` to `AD_FIND_QUERY_VERSION`, then supply the identity
fields. Strict selection requires one match. First, last and zero-based
nth selection are also available. Check the result code before reading
the boolean. On failure the output is false. State predicates, descendant
text and nested filters are unsupported.

Use the same query with `ad_find_exact` and a zeroed `AdNativeHandle`.
Keep the handle on its creating thread and adapter. Call `ad_get` with
`bounds` for JSON or `value` for text. A successful call can return a null
pointer when the property is unavailable or a field is secure. Release
each returned string with `ad_free_string`. Call `ad_free_handle` before
reusing the output slot or destroying the adapter. A copied handle is
invalid as soon as the original is freed.

On macOS arm64, initialize `AdAction` to zero and choose its `kind`.
Pass the action and a live handle to `ad_execute_action`. The default
uses accessibility only. Press a button or link, set or clear a
nonsecure text field, request field focus, check, uncheck or toggle
a checkbox or switch, or expand and collapse a disclosure control.
For set-value, supply UTF-8 in `text`. A focus request can succeed
with unverified delivery. Read the focused state before typing.
A skipped check or expansion leaves the control unchanged.

The explicit
`ad_execute_action_with_policy` accepts the semantic path for headless
and focus-fallback policies. Headed delivery and fallback input are
unavailable. Release each successful `AdActionResult` with
`ad_free_action_result` before reusing its storage. A successful press
records delivery only. Field readback verifies the element value.
Check the application effect before deciding whether to retry.

Native macOS arm64 clients can include `include/agent_desktop.h` and link `runtime/libferro_desktop.dylib` with the runtime directory in their runpath. The embedded subset covers ABI major 7 version checks, adapter lifetime, thread-local errors, running applications, exact window lists, display lists and PNG captures. Only the subset declared in the bundled header is available. Keep the window list alive while passing its borrowed records to `ad_screenshot_window_exact`. Release image buffers with `ad_image_buffer_free`. Free the list after reading its borrowed records.

For accessibility-only browsing call `get_window_state` with numeric `pid` and `window_id`, `include_screenshot: false`, no file destination and `tree_format: "both"`. The default also captures a PNG. Filter by `query` and check `truncated`. Use `ref_id` on supported controls with desktop actions. URLs, labels and field contents may be sensitive.

The Cua-style `click` and `set_value` tools accept an `element_token` from the latest `get_window_state` accessibility read for the window. Pass its `ui_tree_revision` and keep the same JSON `session` label if supplied. Use `call click` or `call set_value` for these forms on the CLI. Only single background accessibility presses and editable string fields are supported. Verify each effect before continuing.

## Visible control

On macOS, keep `ferro-desktop --headed mcp` running for a continuous
blue rim on each display, including while waiting for the next request.
The cursor glides between targets and rests at the last target during
idle time. Close stdin to end the session. The glow lasts at least five
seconds. Separate CLI processes have independent indicators.

For one macOS action, use `--headed` before `click`, `focus`, `set-value` or `scroll-to`
for a visible demonstration. A blue outline and cursor halo mark the
target for at least five seconds. The command waits for that interval.
Web content uses the page bounds clipped to its window. A covered window
stays behind other apps. Feedback requires visible bounds and a main-thread
AppKit host. Background actions keep their short indicator.

To point out controls without opening them, take one snapshot of the
intended window and pass 1 to 32 visible references in order. For example,
run `ferro-desktop --session tour --headed highlight "$FIRST" "$SECOND"`.
With `--headed mcp`, call `desktop_highlight` with `ref_ids` as a string
array. The halo visits one target per second inside one continuous border.
Short CLI sequences hold the last target until five seconds have elapsed.
Allow extra time for accessibility resolution. Highlighting sends no
clicks, key events or scrolls and leaves the physical pointer alone.

Physical movement requires explicit consent and a host started with
`--headed mouse-move --xy X,Y` or `--headed mcp`. The default plugin denies
physical movement. Use `list-displays` to check global point coordinates.
Moving the mouse or pressing a button interrupts the glide. Check the returned disposition
before continuing. Never repeat an uncertain delivery automatically.

## Disclosure controls

Find a reference advertising Expand or Collapse. For WebKit details elements
use the parent group of the summary. Call `desktop_expand` or
`desktop_collapse` with `ref_id` and an optional `timeout_ms` for enablement
(default 5000, zero checks once). Repeated requests skip delivery when the
state already matches. Refresh the snapshot before targeting newly visible
children. Inspect the disposition before considering another action.

For Cua inventory queries, include `include/cua_driver_abi.h` and link the same library. Create a driver with empty options. Use `cua_driver_list_tools_json_v1` to discover the available tools. The embedded macOS library supports inventory reads, `set_window_frame` and `bring_to_front`. Use the owning session handle when a public label is bound. Activation leaves keyboard focus on the target. Check the verified window ID before sending input. Desktop state requires `metadata_only` set to `display` or `pointer`. Keep callback context alive until completion. Release each operation and free both callback buffers independently. The host can bind standard-mode inventory sessions with explicit lifetime and idle limits. Use the authenticated session handle for `get_session` or `list_sessions`. Each caller sees only its own lifecycle metadata. A public session label alone grants no access.

Use `ferro-desktop --session demo status` or `desktop_status` on the same named session to check permissions and the latest snapshot ID and reference count. Anonymous MCP reports only the current connection's snapshot. Status does not refresh stale references. Embedded clients can call `ad_status` and release the JSON with `ad_free_string`.

Call `desktop_list_surfaces` with an exact app name to inspect open menus, sheets, popovers and alerts. The IDs are observation paths. Reinspect after a UI change and use an actionable snapshot reference for controls.

### Large accessibility trees

Use `desktop_snapshot` with `skeleton: true` and `interactive_only: true` to find controls and truncated branches. Expand a branch by passing its `ref_id` as `root` on the same connection. Check `available_actions` before acting. For CLI use `snapshot --app "$APP" --skeleton -i` followed by `snapshot --root "$REF"` in the same session. Add `--compact` or MCP `compact: true` to flatten empty wrappers without geometry.

### Choose a macOS surface

Use `snapshot --app "$APP" --surface sheet` to inspect a sheet. To search only that sheet, run `find --app "$APP" --surface sheet --name Save --count`. Pass `surface` to `desktop_snapshot` or `desktop_find` over MCP.

Omit `--window-id` for application menus. Choose `window`, `focused`, `sheet`, `popover` or `alert` for window content. Use `menu` or `menubar` for application menus. Menu snapshots omit the window field and allow inspection only. Omit the surface when drilling into a `--root` reference. A closed menu invalidates its references.

Check `complete` before concluding that a control is missing. If false, inspect `nodes_observed` and `subtree_truncated` and narrow the next request. A requested depth boundary uses `children_count` and can still be complete.

### Wait without sending input

Use `desktop_wait` with `element` set to a qualified reference in the same session. Choose `exists`, `enabled`, `visible`, `actionable` or `value` as the predicate. For actionable checks specify the intended action. Value checks report character counts. Inspect `observed` before acting. For menu state set `menu` or `menu_closed` and supply the app name.

Start lifecycle waits before the change. For example, use `wait --app "$APP" --event window-opened --window "Export" --timeout 5000`. Check `target_unresolved` on disappearance. A timeout cannot prove that a transient event never happened.

### Embedded reference actions

On macOS arm64, use the bundled agent_desktop.h with libferro_desktop.dylib. Create the adapter in the snapshot session, zero-initialize AdAction and use ad_execute_by_ref_timeout with a qualified reference. Supported semantic routes include check, uncheck, toggle, expand, collapse, click, focus, set-value and clear. Headed actions and automatic focus fallback are unavailable. Inspect the delivery disposition before deciding whether to retry and release all returned JSON with ad_free_string.

## Clipboard privacy on macOS

Use `clipboard_read` to list formats without text. Request `include_text`
only when authorized to read clipboard contents. `desktop_clipboard_get`
returns text by default. `clipboard_write` and `desktop_clipboard_set`
replace the shared clipboard with plain text. `desktop_clipboard_clear`
removes every format. Session labels do not isolate clipboard data.

On Linux, use `desktop_list_apps` for accessibility targets. The
`list_apps` tool and `ferro-desktop call list_apps '{}'` also disclose
visible process names, window titles and installed launcher metadata.
Use them only with permission. Class matches are discovery hints and
cannot establish identity or authorize a launch. No desktop entry is
executed. The last_used field reflects launcher modification time.

On Windows and X11, add `--text` after `get_desktop_state` for a
readable display size or cursor position. MCP returns this summary
alongside structured values.

On Windows, call `get_desktop_state` with `{"metadata_only":"display"}`
for primary screen dimensions in physical pixels and the system scale
factor. Use `{"metadata_only":"pointer"}` for signed cursor coordinates.
These CLI and MCP requests never capture pixels or move the cursor.

On X11, run `ferro-desktop call get_desktop_state '{"metadata_only":"display"}'`
to read the default screen dimensions and scale. Choose `pointer` for
the current root coordinates in pixels. The MCP tool accepts the same
arguments. Both modes read metadata only. Use the separate screenshot command for pixels. Native
Wayland and independent X screens remain unsupported.

Use accessibility first. With permission to capture the selected X11
display, choose its zero-based index from `list-displays` and pass
`screenshot --screen INDEX` or the MCP tool `desktop_screenshot` with
`screen`. Omitting the index selects the primary display. The monitor
must fit inside the root. Pass a new absolute path as the
CLI argument or as `output_path`. Otherwise the CLI returns base64 and
MCP returns an image. Only 24-bit TrueColor displays up to 8,388,608
pixels are supported. App and window selectors are refused.

On X11 with a compatible window manager, use `list_windows` over MCP or
`ferro-desktop call list_windows '{"pid":123,"on_screen_only":true}'`
to inspect native client IDs, client bounds and stacking order. Replace
123 with the target PID. Add an `app` substring to filter by X11 class
without regard to case. A blank or omitted name matches all applications
within the other filters. Higher z_index values are nearer the front.
A null z_index means ordering is unavailable. Filter by PID to limit
title disclosure. The PID is client-reported and cannot authorize actions.
Use `desktop_list_windows` or `list-windows` for the accessibility IDs
accepted by snapshot and find.

On Windows, use `ferro-desktop call list_windows '{"pid":123}'` or MCP
`list_windows` to inspect one process. Replace 123 with the target PID.
The result includes visible tool palettes and minimized windows. Use
`on_screen_only` to exclude minimized and cloaked windows. Without a
filter this discloses desktop titles. Higher z_index means nearer the
front. Use `list-windows` for the accessibility IDs used by snapshot.

On Windows and X11, `clipboard-get --format auto` or MCP
`{"format":"auto"}` selects file references first, then images, then
text. Windows refuses images. X11 exports PNG files.
Request text explicitly if that is the only content you need.

On Windows, use `ferro-desktop call clipboard_read '{}'` or the MCP tool
`clipboard_read` to list formats. Only request `{"include_text":true}`
when authorized. The structured response then includes available text.
The MCP summary omits it. More than 256 formats returns unavailable.

On Windows, request shared clipboard contents only with permission. Use
`clipboard-get` or `desktop_clipboard_get` with the default text format.
Missing Unicode text returns `found: false`. The limit is one million
UTF-16 units. Use `--format file-urls` or MCP `{"format":"file_urls"}`
to read up to 1,024 Windows file paths without opening them. Paths can
reveal private names. Sessions share the clipboard. If its contents
change during a read, the reader retries once. A second change returns
`TIMEOUT`. A delayed owner may
block the read. Images, writes and clearing remain unavailable.

## Linux clipboard

Use `clipboard_read` to list X11 formats without requesting text. Only
pass `include_text: true` with permission. The structured response can
then contain private text. Every session shares the display clipboard.

On X11, use `clipboard-get --format image --out /absolute/path.png`
or `desktop_clipboard_get` with `format` set to `image`. Omit `out` to
create a new file in a private directory under the user cache. Named
sessions use separate directories. An unnamed session uses the shared
temporary directory for this account. Remove exports when finished.
For a chosen path, use a new absolute filename. Ferro validates PNG chunks and compressed
scanline length before publishing a private file. It refuses path
symlinks and existing destinations. The directory must support unnamed
temporary files. With `auto`, a text or file result leaves the path unused.

On X11, use `clipboard-get` or `desktop_clipboard_get` to read UTF-8 or Latin-1 STRING
text from the shared CLIPBOARD selection. Request it only with permission.
Use `--format file-urls` or MCP `{"format":"file_urls"}` to request local
paths. This can reveal sensitive names. Files are never opened.
Direct and incremental reads share a 64 MiB limit. Wayland sessions are
refused. Use `clipboard-clear` or `desktop_clipboard_clear` only with
permission to clear every CLIPBOARD format. Check before retrying.

## macOS clipboard

Use `clipboard-set --image PATH` to copy a PNG. The MCP argument is
`image` for `desktop_clipboard_set` or an absolute `image_path` for
`clipboard_write`. Use `clipboard-get --format image` to export a PNG.
Automatic selection (`--format auto`) prefers file references, then
PNG, then text. Plain text remains the default.

Image reads write to a private file. Named sessions use separate cache
directories. Use `--out PATH` or the MCP `out` argument to choose a
destination. An existing regular file there will be replaced. Delete
exports when finished. Automatic cleanup is pending.

All sessions share the system clipboard. Only connect trusted clients.
`clipboard_read` lists formats and omits private text by default.
Request `include_text` only when needed. `desktop_clipboard_get` returns
text by default and accepts `format` set to `file-urls` for local paths.

`desktop_clipboard_set` accepts text, a PNG path or a `file_url` list of existing
absolute paths. `clipboard_write` accepts text, a PNG path or one `file_path` and
resolves symlinks. File references reveal paths to other applications.
Any write replaces all formats. `desktop_clipboard_clear` removes them.
Inspect the result before retrying an uncertain write.

## Private Cua sessions on Windows

On Windows x64, run `ferro-desktop mcp --legacy-mcp` or
`ferro-desktop mcp --text-only`. The nine tools include
`start_session`, `get_session`, `list_sessions` and `end_session`.
Supply the same `session` label to `list_windows`, `get_desktop_state`
(display or pointer metadata), `clipboard_read`, `set_window_frame` or
`bring_to_front`. Activation can restore a minimized window and change
keyboard focus. Supply the process ID and numeric window ID from the
same inventory row. With a PID alone, the first listed window is used.
Windows can deny foreground access. Check the current window before
retrying a request that could have changed focus.
Each connection has its own in-memory registry using Windows SQLite.
Ending a session blocks further desktop calls on that label until
you restart it. Use default MCP for UI Automation controls.

## Private Cua sessions on Linux

Run `ferro-desktop mcp --legacy-mcp` or `ferro-desktop mcp --text-only`.
Both profiles expose the same ten tools. For example, call `list_windows`
with `{"session":"review","pid":123}` using the target PID. Call
`get_session` with `{"session":"review"}` to inspect that binding.
The other desktop tools are `list_apps`, `get_desktop_state` for display
or pointer metadata, `clipboard_read`, `set_window_frame` and `bring_to_front`.

On managed X11, `ferro-desktop call bring_to_front '{"pid":123,"window_id":456}'`
changes keyboard focus. Use a matching PID and numeric X11 window ID
from `list_windows`. With only a PID the first listed client is used.
Check `activated` and `front_window_id` before sending input. If activation
cannot be confirmed, inspect the desktop before retrying. Wayland is
unsupported.

Use `list_sessions` for this connection's active sessions. After
`end_session`, explicitly call `start_session` to reuse that label.
Closing stdin discards the in-memory registry. Labels confer no new
desktop permissions. Use default MCP for AT-SPI controls.

## Agent sessions on macOS

Pass the public run ID to `ad_adapter_create_with_session` to exchange
references with the CLI. Status, snapshot, wait and by-reference
operations check the run at each call and reject ended runs. When
tracing is enabled these operations record their command outcome.

To bind agent tools on macOS, start `ferro-desktop --session ID mcp`.
Each supported agent operation checks the active run again. Ending it
from the CLI blocks later operations on the open connection. The server
keeps its discovery and ping endpoints available.

Use `desktop_session_start` with optional `name` and `no_trace` fields.
The returned ID belongs to a new run. The current server keeps its
original binding. Use `desktop_session_list` to review local runs.
Pass an explicit `id` to `desktop_session_end` or omit it to end the
server's run. For a bound run, use `desktop_trace_show` with optional
`event` and `limit`, or `desktop_trace_export` with `out` and `limit`.
A tool call cannot change the server binding.

Use `ad_set_log_callback` to register a synchronous debug listener
for snapshot requests and missing by-reference snapshots. Level 4
messages contain JSON. Copy the message before returning if needed.
The host must tolerate concurrent calls and keep the callback loaded
until all callers finish. Pass NULL to clear it. Recursive logging on
the same thread is suppressed.

Run `ferro-desktop session gc --older-than 86400` to remove ended
session records and events at least one day after end. This operation
is permanent. With no age filter, all ended runs are candidates.
By default, the last five minutes of event activity protect a run.
Pass `--ended` to include recent activity. MCP offers the same options
as `desktop_session_gc` with `older_than` in seconds and `ended` as a
boolean. Active runs, commands still in progress, exported reports and
retired IDs are preserved. Each admitted command holds a shared lock
until it finishes or its process exits. Tracing is optional.

A C client can open a CLI session with `ad_adapter_create_with_session`
and read its trace with `ad_trace_show`. Pass zero for all events, a
negative limit for the default page or a positive limit for the latest
matches. Pass NULL for all event types or a prefix such as `command.`.
Free each returned JSON string with `ad_free_string`, including errors.

Run `ferro-desktop session start --no-trace --name review` to create a
private run. Use its generated `session_id` with `--session ID` on each
command or set `AGENT_DESKTOP_SESSION` for CLI actions. An explicit ID
takes precedence, followed by `FERRO_DESKTOP_SESSION`. A display name
can repeat. Session names accept up to 128 UTF-8 bytes.

Use `ferro-desktop session list` to inspect session metadata. Run
`ferro-desktop session end ID` to end a session, then unset the active
environment variable. Repeating end preserves the first end time.
Cua driver bindings and desktop permissions remain independent.

Ferro stores its own SQLite database in the macOS user cache. To
isolate runs, set `AGENT_DESKTOP_HOME` to an existing absolute directory
you own with permissions 0700. The directory must be private and free
of symlinks. Ending a run keeps its metadata.

Omit `--no-trace` to record command events. Before ending the run,
use `ferro-desktop --session ID trace show --event command. --limit 10`
to read the last ten matching events. Prefix matching is case sensitive.
The default limit is 500. Set it to zero to read every match.

Traces contain process IDs, session IDs, timestamps, command names and
success flags. They omit command arguments, output, field values,
clipboard data, window titles and screenshots. Supported CLI events
cover observation, reference actions, window operations, session lists
and trace reads. A missing end event can mean an interrupted command.
A trace cannot prove whether an action reached its target.

Use `trace show --event ref.resolve.` to check cached reference
lookups. A failed lookup records its error code. The trace omits
reference strings and live element names.

Use `ferro-desktop --session ID trace export --out timeline.html` to
create a private, offline HTML timeline. Expand an event to inspect
its recorded fields. The default export includes the latest 5000
events. Pass `--limit 0` for all events. Omit `--out` to use
`sessions/ID/trace-ID.html` under the session store. Choose an unused
file name for each export. Existing files are preserved.

C callers can use `ad_trace_export(adapter, -1, NULL, &json)` for the
default limit and location. Free the returned envelope with
`ad_free_string`. The path, byte size, event counts and truncation
flag describe the exported file. Screenshot embedding is unavailable.

## Private Cua sessions on macOS

Run `ferro-desktop call check_permissions '{}'` locally. Add `--text`
for a readable summary. In default, legacy or text-only MCP,
call `check_permissions` to read the
Accessibility scope, Screen Recording and Input Monitoring grants,
and Secure Event Input state. This check never raises a permission
prompt or captures the screen. Direct capture readiness stays
`not_checked`. A request with `prompt: true` is refused.

Run `ferro-desktop mcp --legacy-mcp` and call `start_session` with
`{"session":"review"}`. Use the same label for `get_session`,
`get_window_state`, `click`, `set_value` and `end_session`. Omitting
the label selects the connection's implicit session. Use `list_sessions`
with a limit of 1 to 100 and pass a returned `next_cursor` as `cursor`.
The default page size is 50.

A recognized operation opens its session automatically, even if its
target is later rejected. An unknown tool or ambiguous session label
does not open a session. Once you end a session, call `start_session`
before using its label again. Labels beginning with `__cua_runtime_`
are reserved.

Explicit sessions belong to one stdio connection. Ending a session
retires its element tokens. After restart, revival or five minutes of
inactivity, start the session and obtain a fresh tree. A session grants
no permissions. The CLI's `--session NAME` remains a separate handoff
mechanism. The mixed MCP server does not offer lifecycle calls.

Run `ferro-desktop mcp --text-only` for the same Cua tools without
inline images. A window request returns an accessibility tree even if
`include_screenshot` is true. Keep the tree enabled when you need
element tokens. **An explicit `screenshot_out_file` still requests a
capture and writes a file.** Omit the path to avoid capturing pixels.

A successful `start_session` echoes any supplied `cursor_badge` settings.
Cursor badges have no visible effect in this build. In both private
profiles, `list_windows` accepts a session label alongside a PID or
application filter. The top-level `current_space_id` is null when
the optional macOS query is unavailable. Each window can also report
`space_ids`, its display's `current_space_id`, and `on_current_space`.
A null value means the system could not establish that fact. The
global Space can differ from the window's display. Cua policy
enforcement remains unavailable.

Across macOS, Linux and Windows, an ordinary desktop call can open a
fresh session after five idle minutes. Acquire fresh element references.
Explicitly ended sessions still require `start_session` before use.

### macOS pointer input from C

Prefer accessibility actions for controls with a known target. For a
screen coordinate, use `ad_mouse_event` or `ad_mouse_event_with_modifiers`
with a move or a click. These calls move the system pointer and require
Accessibility permission. Release held buttons first. Use a click count
from 1 to 100. Standalone button down and up are unsupported.
If delivery is interrupted, inspect the current state before retrying.

Use `ad_mouse_wheel` for signed line deltas at a screen point. Positive
values scroll left on X and up on Y. Each nonzero delta rounds to at
least one line. The maximum is 1000 rounded lines per axis. Bits 0–3
of the modifier mask select Command, Control, Option and Shift.

`ad_drag` uses the left button. Allow 200 ms for pickup. Zero duration
selects a 300 ms move and zero drop delay selects a 500 ms dwell.
The five-second budget includes pickup and cleanup. If interrupted,
check the pointer and target before deciding how to recover.

### Read macOS notifications from C

Call `ad_list_notifications` with Notification Center already open.
A null filter selects all visible rows. Set `has_limit` to apply the
numeric limit. Fetch records with zero-based `ad_notification_list_get`.
The record's one-based index can have gaps after filtering and can change
on refresh. Treat notification text as private. Free the list with
`ad_notification_list_free` once all borrowed strings are no longer needed.

Both C dismissal calls use headless policy on macOS. Valid requests
return `AD_RESULT_ERR_POLICY_DENIED` and leave notifications intact.
Single dismissal requires a positive index and an expected app or title.

For a named action, pass `ad_notification_action` the observed row index,
app and title. Keep Notification Center open. Focus fallback or headed
policy is required. A successful press has an unverified outcome.
Do not automatically retry it. Release results with `ad_free_action_result`.

Use `list-notifications --app Calendar --limit 2` or call the MCP tool
`desktop_list_notifications` with `app`, `text` and `limit` filters.
Only request notifications you are authorized to read. The command
returns private content to the caller and leaves Notification Center open.

Use `wait --notification --app Calendar --timeout 5000` for a new alert
within five seconds. The MCP tool `desktop_wait` accepts `notification`
as a boolean. In C, set `mode.surfaces.notification` and `scope.timeout_ms`.
Leave Notification Center open. Existing alerts form the baseline.

Use `--headed notification-action INDEX ACTION --expected-app APP`
or `desktop_notification_action` on a headed MCP server. Supply the
observed app and title together when possible. A successful press
does not confirm the outcome. Check the app before retrying.

For direct dismissal, use `--headed dismiss-notification INDEX` with
`--expected-app` or `--expected-title`. The headed MCP tool is
`desktop_dismiss_notification`. A filter does not renumber rows.
Check Notification Center if delivery is uncertain.

To remove matching visible alerts, use
`--headed dismiss-all-notifications --app APP` or
`desktop_dismiss_all_notifications` on a headed server. Omitting the app
includes every visible app. Check `failed_count` and `failures` before
deciding what to do next.

### Coordinate hover on macOS

With explicit consent, use `--headed hover --xy X,Y` or `desktop_hover`
on a headed MCP host. Use `--timeout-ms` for the time allowed before
motion starts. A stateless command cannot hold the cursor during a
pause. For a delayed observation, wait separately and inspect the
application. Success verifies the pointer position only. Element
references are still unsupported for hover.

### Coordinate dragging on macOS

With explicit consent, use `--headed drag --from-xy X,Y --to-xy X,Y`
or `desktop_drag` with `from_xy` and `to_xy` on a headed MCP host.
This version accepts screen coordinates only. Confirm both points
on active displays first. Pickup takes 200 ms. Movement defaults to
300 ms and the drop delay to 500 ms. Use `--duration`, `--drop-delay`
and `--timeout-ms` to adjust the timing. Allow time for the whole
operation. If interrupted, inspect the source and destination before
deciding whether to retry.

### Wheel scrolling on macOS

Use `--headed mouse-wheel --x X --y Y` with explicit consent or call
`desktop_mouse_wheel` on a headed MCP host. Omit the deltas to scroll
down three lines. Positive `--dx` scrolls right and positive `--dy`
scrolls up. A nonzero horizontal delta alone sends no vertical motion.
The response reports requested line deltas. Check the application for
the actual scroll position before deciding whether to repeat the action.

### Physical clicks on macOS

Prefer a reference-based click when an accessible control is available.
With explicit consent, use `--headed mouse-click --xy X,Y` or start the
MCP host with `--headed` for `desktop_mouse_click`. Choose `left`, `right`
or `middle` with `--button`. The default is a single left click.
Use `--count` for 1 to 100 clicks and repeat `--modifiers` for distinct
keys. A successful response means Ferro posted the event sequence.
Check the application state before taking another action.

### Stateless mouse holds on macOS, Linux X11 and Windows

`mouse-down` and `mouse-up` accept `--xy X,Y`, an optional `--button`
and repeatable `--modifiers`. The MCP tools are `desktop_mouse_down` and
`desktop_mouse_up`. Both refuse headless input. Even with `--headed`,
these commands refuse to hold a button because they cannot guarantee
release. No pointer event is sent.

### Stateless key holds on macOS, Linux X11 and Windows

`key-down COMBO` and `key-up COMBO` check shortcut syntax and platform policy.
The MCP tools are `desktop_key_down` and `desktop_key_up`. A blocked shortcut
returns `POLICY_DENIED`. Even with `--force`, a valid request returns
`ACTION_NOT_SUPPORTED` because a stateless process cannot guarantee release.
Neither command sends keyboard events.

### Standard MCP input

Send one UTF-8 JSON object per line. The standard server accepts up to
4 MiB per message, excluding the newline. It skips blank lines, rejects
oversized messages with error `-32600` and resumes at the next line.
Invalid UTF-8 or a raw NUL byte returns `-32700`. The Cua legacy and
text-only profiles use their own readers.

### Duration waits over MCP

An unnamed standard connection can keep eight duration waits pending.
Responses may arrive out of order. Match them by request ID. Send
`notifications/cancelled` with the original `requestId` to cancel a timer.
A ninth tool call returns a busy error. Closing stdin drains accepted waits.
Named waits still run synchronously through session and trace checks.

### Read macOS driver settings

Use `ferro-desktop call get_config '{}'` or the `get_config` MCP tool.
Window reads default to 250 accessibility nodes, depth 25, a 1,000 ms
walk deadline and a maximum image dimension of 1,366 pixels. To inspect
a larger tree, supply `max_elements` in the `get_window_state` request.
With a nonblank `query`, the limit counts matching rows and defaults to
2,000. Ancestors stay visible for context. For example, use
`{"query":"Search","max_elements":1}` with your window and process IDs to
find the first match. The walk deadline still applies.

Use `"full_output":true` to receive both `tree_markdown` and `elements`.
Full mode omits the `tree_format` field and returns both representations
even when a single format is requested. It raises the default limit to
2,000. Explicit limits still apply. Use `"verbose":true` to see walk diagnostics
without changing the tree format or raising the default node limit.
Both verbose and full mode report `nodes_visited`,
`nodes_pending` and `walk_elapsed_ms`. Pending counts the children the
walker skipped at a limit. A timeout or exhausted node budget sets
`truncation_reason` in either mode. Background input metadata remains open.

For an unfiltered walk in a native container with at most 16 children,
the walker sets aside up to eight nodes per sibling. Small budgets can
therefore stop a deep branch before all nodes have been used. Web content
and filtered searches continue in traversal order.
The response reports Ferro’s version and disabled agent cursor settings.

### Session screenshot size

For `get_config`, a non-string `session` reads the unnamed configuration.
Pass a string to select a named session. Duplicate labels and unknown
options are rejected. This fallback applies only to configuration reads.

In the macOS Cua legacy and text-only MCP profiles, use `set_config` with
`{"session":"review","max_image_dimension":800}` to cap the longest edge
of subsequent screenshots in that session. A value of zero disables
resizing. A dimension supplied to `get_window_state` applies to that read
only. End the session or close the connection to discard the setting.
Text-only requests still need an explicit file destination to save pixels.
Omit the session label to save the default in
`~/.ferro-desktop/settings.sqlite3`. The new default applies to reads
without an override, including subsequent connections. Named overrides
remain private to the connection. If the private store is unavailable,
the write fails.

On macOS, `set_config` accepts window tree limits and
`max_image_dimension` together. A session label makes only the screenshot
size private. Tree limits apply across sessions. An invalid tree limit or
a screenshot size above 4294967295 rejects the update. Cua ignores a
nonnumeric screenshot size and still applies valid tree limits.
Send zero to restore the default for a tree setting.

The macOS driver stores packed MCP preferences for `image.format`
(`png` or `jpeg`) and `image.quality` (1–95). Use `default` to reset a
key to PNG or quality 85. Read the saved values with `get_config`.
The packed tools are still unavailable. Legacy screenshots remain PNG.

The macOS `cursor.badges` preference accepts `minimal`, `verbose`, `off`
or `default`. Resetting restores `minimal`. The preference applies across
connections. Ferro does not yet draw an agent cursor. The
`agent_cursor.enabled` field remains false.

| Key | Range | Default |
| --- | --- | --- |
| `get_window_state.max_elements` | 1–2000 | 250 |
| `get_window_state.max_depth` | 1–25 | 25 |
| `get_window_state.timeout_ms` | 100–120000 | 1000 |

Explicit limits on a read take precedence. Full output and searches
use up to 2000 nodes and 25 levels unless the request sets those limits.
Use `get_config` to inspect the saved and effective settings.
