---
name: ferro-designer
description: Work with Ferro Designer through its CLI and stdio MCP server. Create and edit .ferro-ds design systems, check their contrast, sync them to GitHub repositories by pull request, run and restyle a linked app in App Designer, and generate SVG and basic-shape 3D assets.
---

# Ferro Designer Skill

Use the `ferro-designer` MCP server, or the matching CLI verbs, to do anything the studio can do. List every tool with `ferro-designer capabilities --json`.

## How to work
1. Read first: `studio_state_get`, `project_list`, `ds_list`, `ds_get`, `forge_asset_list`, `app_preview_status`.
2. Use the IDs those tools return. An unknown ID is an error.
3. Make the change, then check `"ok": true` in the result before you report it.
4. If a result has `"confirmation_required": true`, ask the person. Repeat the call with `confirm=true` only after they agree.

## Main tool groups
- **Projects:** `project_*`, `repo_*`, `github_*`
- **Design System:** `ds_*`, `component_scaffold`, `pattern_*`, `release_*`
- **App Designer:** `app_*`. Ferro Designer must be open.
- **Asset Forge:** `forge_*`
- **Brand:** `brand_*`
- **Design knowledge:** `knowledge_*`
- **Studio:** `studio_*`, `router_*`, `wizard_*`, `connector_*`, `storage_*`

## Share a brief and preserve decisions
1. Resolve the project and design system with `designer_context`. Call `designer_brief` with the project, outcomes and a fresh `request_id`. Keep the returned thread ID and brief revision. Use `designer_converse` for notes and `designer_progress` to resume from the last `next_cursor`.
2. Use `designer_explore` to compare the same copy across directions. Read the saved mix and source warnings with `designer_board`. The person keeps or rejects regions in Designer and decides what to remember.
3. Start a delegated draft with `designer_delegate` while the app is open. Track its `job_id` with `designer_progress`. Keep the job cursor separate from the thread cursor. Retry an interrupted connection with the same request ID and inputs. Only the person in Designer can approve a pending job.
4. Use `designer_review` with the same `thread_id` and `artifact_id` across build revisions. Keep captures local unless the person approves sharing the first web screenshot. Native observations stay local.
5. Use `designer_handoff` to draft a diff, then verify it against the current source and evidence. The tool leaves the checkout untouched. Feedback, a kept direction and a clean verification grant no permission to apply a patch.

## Export a portable theme
Use `export_bundle` with a saved `system`, `target=ferro-theme`, `variant`, `theme_id`, `theme_name` and `version`. Choose one available variant or `all`. Review the JSON in `content`, and tell the person what `not_exported` lists. When `style_content` is there, save it beside the theme under `style_filename`. When `style_refused` is there, the theme is complete without its style: give the person that reason. Only the person in Designer can submit a theme for review or change shared appearance preferences.

## Build a website from repositories
1. Link each repository with `repo_clone`, then call `repo_brief`. Write copy only from its statements, and keep the source of each claim.
2. Call `knowledge_search` for the surface, and `brand_get` for the marks and voice. Choose one idea that comes from the product itself. Set colors and type in the design system before you write a page.
3. Call `trial_suggest` and choose a combination of layout, medium, motion and interaction that fits the product. Record the verdict with `trial_save` at the end. Then call `site_create`: `story` for scroll-driven HTML and CSS, `scene` to add WebGPU 3D. Read its `SITE.md`, then edit the files with your own tools.
4. Call `app_preview_start`, then `app_preview_status` until it has a URL.
5. Look at the page with `app_capture`: `frames=6` for the whole page, `across=time` for animation, `sizes` for several window sizes side by side on one picture. Use controls with `app_interact`, which can also drag.
6. Run `app_accessibility` at 1920, 1440, 1024 by 768, 820 and 390 pixels until it lists no AA or AAA issues. It also tries each hover style, so it finds a label that fades under the pointer. If the page has a theme switch, set `each` to the selector of its choices to check every theme. Look once more with `motion` set to `reduced`.
7. Fix what looks weak, and repeat until `app_diagnostics` shows no problems, no `stretched_images` and no `cut_off_words`, at phone size as well. Keep `cut_by_first_screen` empty at 1440 x 900. Look again after every change; do not judge a page from its code.
8. Look at the real Ferro Designer window too, with Ferro Desktop (`desktop_screenshot` with the app and window ID) when it is installed. `app_capture` shows the page off screen, and the person sees the window.
9. Save what you learned with `knowledge_save`.

## Design an app screen
1. Call `knowledge_search` with `surface` set to `desktop` or `mobile`. Write down the one question that the screen answers.
2. Call `site_create` with `starter=app`, and read its `SITE.md`. Design the screen there with sample data, then check it with `app_capture` and `app_accessibility` at the window sizes of the product.
3. Design the empty, busy and failed states too.
4. Build it in the product's own code. Then look at the real window with sample data, never with a person's own.

## Make pictures and marks
- For a 3D asset, use `forge_asset_export` with `format=usdz` or `format=glb` for a mesh, or `format=json` for the scene. Meshes include the finished geometry and adjusted materials. They omit textures, the camera, lighting and turntable animation.
- `forge_image_models` lists the picture models on this computer. `forge_image_generate` makes a picture, and `forge_asset_refine` changes one while it keeps the camera and light. Open each result before you use it. To put versions of one scene in layers, export each with the same `crop`. To give the lamps of a scene any colour on a page, export the lit version with `unlit` set to the version with its lights off, and use the result as a CSS mask. `forge_asset_compare` says where two versions differ, in percent, so you can put a button, a label or a mask on that part.
- `brand_character_save` keeps a character: its look and its pictures. Name it in `characters` of `forge_image_generate`, and it stays the same in every scene. The chosen logo of its `product` goes along as the first reference picture, so you can build the character from it.
- `brand_mark_save` keeps an SVG mark, `brand_board` shows marks at each size on light and dark, and `brand_export` writes icon files.
- `studio_navigate` moves the window: `screen` for the area, `item` for one asset, mark or lesson. Move there, then look with Ferro Desktop.

## Safety defaults
Storage sync, connector network calls and local asset generation are off. The person turns them on in Settings -> CLI / MCP & Audit, or starts the server with `--allow-storage-sync`, `--allow-connector-network` or `--allow-local-3d-tools`. Pull requests and repository creation need the Storage Sync setting itself.
