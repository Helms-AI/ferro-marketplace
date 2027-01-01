# FerroDesktop

Lets your agent see and use the apps on your computer.

It reads an app the way a screen reader does: buttons, fields and text, with their names. So it can press the right button without guessing from a picture.

It can also read web pages in a browser, take pictures of a window, and check that an action worked.

**On a Mac, it needs Accessibility.** Allow it for the app that your agent runs in.

## Install it

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro-desktop@ferro
```

For [Codex](codex) and [Antigravity](antigravity) only the command changes.

## Try this

“Open System Settings, and tell me which version of macOS this is.”

## Facts

| | |
|---|---|
| Version | 0.220.0 |
| Works on | macOS on Apple silicon, Linux on ARM64, Windows on x64 |
| Brings | A guide and 65 tools |
| Made from | [`b9e3674`](https://github.com/Helms-AI/ferro-desktop/commit/b9e3674) in [Helms-AI/ferro-desktop](https://github.com/Helms-AI/ferro-desktop) |

## All 65 tools

Your agent picks the tool. The descriptions are the plugin’s own.

| Tool | What it does |
|---|---|
| `desktop_version` | Show version, target architecture and OS. |
| `desktop_status` | Inspect session metadata and permissions without prompting or reading the UI tree. |
| `desktop_session_start` | Start a private macOS agent run. |
| `desktop_session_list` | List local agent runs. |
| `desktop_session_end` | End an agent run by ID or server binding. |
| `desktop_session_gc` | Collect ended agent sessions and their recorded events. |
| `desktop_trace_show` | Read recent agent events. |
| `desktop_trace_export` | Create a private HTML timeline. |
| `desktop_hover` | Move to a screen point and verify pointer position. |
| `desktop_drag` | Drag between two screen points with --headed. |
| `desktop_mouse_wheel` | Scroll at a screen point with --headed. |
| `desktop_mouse_click` | Click at a screen point with --headed. |
| `desktop_key_down` | Validate a keyboard shortcut. |
| `desktop_key_up` | Validate a keyboard shortcut. |
| `desktop_mouse_down` | Stateless pointer holds are unavailable. |
| `desktop_mouse_up` | Stateless pointer holds are unavailable. |
| `desktop_list_notifications` | Read private notifications from an open Notification Center. |
| `desktop_notification_action` | Press a named action on a visible notification after checking its identity. |
| `desktop_dismiss_notification` | Dismiss a visible notification after checking its identity. |
| `desktop_dismiss_all_notifications` | Dismiss the original matching alerts in an open Notification Center. |
| `desktop_permissions` | Check macOS permissions without prompting. |
| `check_permissions` | Read macOS grants and Secure Event Input. |
| `get_config` | Return the current driver configuration. |
| `desktop_list_apps` | List running applications. |
| `desktop_list_surfaces` | List open accessibility menus, alerts, sheets and popovers for one application. |
| `desktop_list_windows` | List desktop windows, optionally filtered by application. |
| `desktop_resize_window` | Resize application window using macOS Accessibility. |
| `desktop_move_window` | Move application window to new position using macOS Accessibility. |
| `desktop_focus_window` | Bring a window to front and confirm OS focus. |
| `desktop_minimize` | agent-desktop minimize: Minimize application window. |
| `desktop_maximize` | agent-desktop maximize: Maximize or zoom application window. |
| `desktop_restore` | agent-desktop restore: Restore minimized or maximized window. |
| `desktop_list_displays` | List active display IDs, point bounds and backing scales. |
| `desktop_mouse_move` | Glide the physical pointer with a visible screen glow. |
| `desktop_highlight` | Point out visible controls for one second each with a gliding cursor and continuous session glow. |
| `desktop_screenshot` | Capture a window or display as PNG. Omitting all selectors captures the primary display. |
| `desktop_snapshot` | Read an application menu or window accessibility tree. |
| `desktop_find` | Find controls and text in an application window or menu. |
| `desktop_wait` | Wait for a duration, text count, window title, new notification, menu state, lifecycle event or live element predicate without sending input. |
| `desktop_get` | Read a control from the current snapshot or named session. |
| `desktop_is` | Read an accessibility state and its applicability. |
| `desktop_clear` | Clear and verify a text field. |
| `desktop_scroll` | Scroll a referenced area up, down, left or right using accessibility. |
| `desktop_scroll_to` | Reveal an accessible control and verify its visible bounds without wheel input. |
| `desktop_expand` | Expand an accessible disclosure and verify its state. |
| `desktop_collapse` | Collapse an accessible disclosure and verify its state. |
| `desktop_check` | Check a checkbox or switch if needed and verify its state. |
| `desktop_uncheck` | Uncheck a checkbox or switch if needed and verify its state. |
| `desktop_toggle` | Press a checkbox or switch once and verify the change. |
| `desktop_click` | Press a button or link using accessibility without physical input. |
| `desktop_focus` | Set accessibility focus and verify it. |
| `desktop_set_value` | Set and verify a text field. |
| `desktop_clipboard_get` | Read clipboard text, file references or PNG data. |
| `desktop_clipboard_set` | Supply text, a PNG path or a list of existing absolute paths. |
| `desktop_clipboard_clear` | Remove all system clipboard formats. |
| `list_windows` | List macOS windows with numeric IDs. |
| `list_apps` | List running and installed Mac applications, including bundle paths and active state. |
| `get_desktop_state` | Read main display dimensions or pointer coordinates in points without image capture. |
| `get_window_state` | Observe a window with accessibility and optional PNG or JPEG. Use elements or both for desktop action references. |
| `click` | Press a snapshot element using background accessibility. |
| `set_value` | Set and read back an editable field using an accessibility token. |
| `clipboard_read` | List available formats. |
| `clipboard_write` | Write text, a PNG image or one file reference. |
| `set_window_frame` | Move and resize one exact window using list_windows coordinates and verify the result. |
| `bring_to_front` | Leave a Mac window in front and verify focus. |
