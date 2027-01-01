# Ferro Designer

Design systems, from a first color to a pull request.

Your agent can make a design system, check its contrast, compare it with your code and prepare the fix.

The plugin has the tools, not the app. A few tools need the app’s window, and say so. [Build the app](https://github.com/Helms-AI/ferro-designer) if you want to watch.

## Install it

```sh
claude plugin marketplace add Helms-AI/ferro-marketplace && claude plugin install ferro-designer@ferro
```

For [Codex](codex) and [Antigravity](antigravity) only the command changes.

## Try this

“Make a design system called Harbor with a blue accent, check the contrast, and fix what fails.”

## Facts

| | |
|---|---|
| Version | 0.4.0 |
| Works on | macOS on Apple silicon |
| Brings | A guide and 183 tools |
| Made from | [`793a69d`](https://github.com/Helms-AI/ferro-designer/commit/793a69d) in [Helms-AI/ferro-designer](https://github.com/Helms-AI/ferro-designer) |

## All 183 tools

Your agent picks the tool. The descriptions are the plugin’s own.

| Tool | What it does |
|---|---|
| `designer_status` | Emit runtime version, 7 contracts, execution modes, and targets. |
| `designer_tck` | Run all 7 zero-vtable contract TCK suites. |
| `export_bundle` | Compile a design system to ferro-ui, dtcg-json, dtcg-2025, web-css, llms-txt, design-agent-md, tailwind-v4, react-ts, swiftui, three-3d, html-pdf, or widget-catalog. |
| `router_get` | List actually detected local AI harnesses alphabetically. |
| `gate_audit_wcag` | Audit all 7 official palettes against WCAG 2.1 AA/AAA. |
| `project_list` | List persisted GitHub Projects from projects.json. |
| `widget_catalog_export` | Export constrained token-bound adaptive widget catalog. |
| `repo_design_context` | Return live bound Design System tokens, component contracts, assets, and adherence violations for a repo. |
| `audit_repo` | Scan repository against active Design System adherence, guardrail, and microcopy rules. |
| `component_parity` | Return cross-repo component implementation parity matrix for a project. |
| `ds_assets` | List bundled assets with absolute paths and categories for a design system. |
| `studio_set_palette` | Set the active Studio theme palette and persist settings.json. |
| `ds_update_token` | Update or create a design system token (dark and/or light override) and persist bundle. |
| `repo_stage_patch` | Persist a previewable design sync patch to staged-patches.json. |
| `project_link_repos` | Link one or more repositories to a persisted project in projects.json. |
| `design_critique_diff` | Audit a repo path against active design system, guardrails, and microcopy rules returning summary critique. |
| `design_guardrails` | Inspect active design system guardrails policy. |
| `design_suggest_copy` | Lint UI microcopy text against active design system voice rules. |
| `design_scaffold_pattern` | Preview a stack-aware token-bound page pattern scaffold. |
| `design_extract_repo` | Mine OKLCH color clusters, scales, fonts, and components from a local repo. |
| `ds_create` | Create and persist a new .ferro-ds bundle (optionally selecting it). |
| `ds_select` | Select the active design system in settings.json for live Studio sync. |
| `project_create` | Create and persist a new project bound to a design system. |
| `design_extract_reference_dna` | Sample real dominant OKLCH palette DNA from a local image file. |
| `repo_heal_drift` | Build a targeted adherence/drift fix patch for a linked repo checkout. |
| `mcp_events` | Read recent live conversational MCP and CLI traffic events. |
| `assistant_threads` | List persisted assistant conversation threads for a project or global scope. |
| `assistant_thread_create` | Create and activate a new persisted assistant conversation thread. |
| `assistant_thread_select` | Select an existing persisted assistant thread by ID. |
| `assistant_thread_clear` | Delete every message of the active or specified assistant conversation. |
| `layout_panel_set` | Configure assistant dock edge, pin state, and persisted splitter panel sizes. |
| `connector_add_custom` | Register a custom OAuth or MCP service in the shared connector registry. |
| `connector_discover_oauth` | Discover RFC 9728 / RFC 8414 OAuth endpoints for an issuer or MCP URL (requires --allow-connector-network). |
| `mobbin_search` | Search Mobbin reference screens as the connected Mobbin account. |
| `ds_get` | Read a design system: tokens, type styles, components, guardrails and other rules, with counts and lock. Pass sections to keep the result small. |
| `ds_upsert_component` | Create a component, or change only the given fields of an existing one. With markup and styles the component can be shown and placed in a page. |
| `release_cut` | Cut a SemVer release: save the version, lock and agent files, sync connected storage and optionally open repository sync PRs. |
| `forge_object_3d` | Generate a 2D or 3D asset with a local AI harness, using the active design system and current asset, and save it to Asset Forge history. |
| `assistant_ask` | Ask the design assistant: the chosen model answers, or the Router's pick while the choice is auto. It can read the studio but not change it; suggested changes come back as a proposal. |
| `wizard_start` | Start a guided wizard and return its first question, options and controls. |
| `wizard_get` | Read a wizard's current question, options, controls and draft, and list saved sessions. |
| `wizard_step` | Answer the wizard's current question and return the next one. |
| `wizard_control_set` | Change one control of the wizard's current step and update the draft. |
| `wizard_back` | Undo the wizard's last answer and return to that question. |
| `wizard_apply` | Write a wizard's draft to the active design system, with its emblem and new project if it has them. |
| `repo_patch_list` | List staged repository patches with their content. |
| `repo_patch_dismiss` | Dismiss one staged patch, or all of them. |
| `repo_patch_apply` | Apply one staged patch to its file in the local clone. It doesn't commit or push. |
| `repo_patch_open_pr` | Commit the drift or critique fix for one repository to a branch and open a GitHub pull request. |
| `project_select` | Make a project the active one. |
| `project_bind_design_system` | Bind a design system to a project. |
| `project_delete` | Delete a project from Ferro Designer. Local clones and GitHub repositories are not deleted. |
| `project_audit` | Scan every cloned repository in a project for design drift. |
| `project_heal_drift` | Build drift fixes for one or every cloned repository in a project and stage them for review. No repository file changes. |
| `project_sync_design` | Commit design tokens to a branch and open a GitHub pull request for one, several or all linked repositories. |
| `project_component_source` | List the files the design system's components become in a cloned repository, in the repository's own stack, and what changes in each. Writes nothing. |
| `project_sync_components` | Commit the design system's components to a branch of a cloned repository, as code in its own stack, and open a GitHub pull request. Also writes DESIGN_PLACEMENTS.md, which says where each placed component goes. Does not change a page. |
| `ds_adopt_from_repo` | Create a design system from a cloned repository's existing styles and optionally bind it to the project. |
| `repo_status` | Show clone, platform, sync and pull request status for linked repositories. |
| `repo_diff_preview` | Preview the token file change that a sync would make in a cloned repository. |
| `repo_clone` | Clone a GitHub repository into a new folder and link it, or link a folder that is already cloned. Never overwrites a folder. |
| `repo_update` | Change a linked repository's platform, token file path or local folder. |
| `repo_redetect_stack` | Detect a cloned repository's platform and token file path again. |
| `repo_unlink` | Remove a repository from a project. The local clone and the GitHub repository are not deleted. |
| `repo_recommendations_list` | List GitHub repositories that may belong in a project. |
| `repo_recommendation_dismiss` | Hide a recommended repository, or show all hidden ones again. |
| `github_auth_status` | Show the signed-in GitHub account and other available accounts. |
| `github_account_switch` | Switch the active GitHub CLI account. This affects every app that uses gh on this Mac. |
| `github_repos_list` | List GitHub repositories the signed-in account can use. |
| `github_repo_create` | Create a GitHub repository, link it to a project and optionally clone it. |
| `ds_list` | List every design system with its version, counts and which one is active. |
| `ds_files_list` | List the files in a design system bundle. |
| `ds_principles_update` | Replace, add or remove design principles. |
| `ds_token_delete` | Delete a token and its light and dark overrides. |
| `ds_tonal_ramp_apply` | Generate an OKLCH tonal ramp from one color and save its stops as primitive tokens. |
| `ds_theme_twins_derive` | Derive matching dark, light and high-contrast semantic colors from a brand color and save them. |
| `ds_contrast_audit` | Check text and background token pairs against the system's WCAG and APCA limits. |
| `ds_contrast_autofix` | Adjust failing text colors until they meet the system's contrast limits. |
| `ds_type_style_upsert` | Create a type style, or change only the given fields of an existing one. |
| `ds_type_style_delete` | Delete a type style. |
| `ds_density_set` | Set the density profile. |
| `ds_layout_grid_set` | Change the layout grid and breakpoints. |
| `ds_z_layers_set` | Add, change or remove z-index layers. |
| `ds_interaction_states_set` | Change focus, hover, pressed, disabled and loading behavior. |
| `ds_guardrails_set` | Change the design guardrails that audits enforce. |
| `ds_motion_set` | Add, change or remove springs and choreographies, and set the reduced-motion policy. |
| `ds_microcopy_rules_set` | Change the microcopy rules and examples. |
| `ds_iconography_set` | Change the icon drawing rules. |
| `ds_dataviz_set` | Change chart axis, gridline and numeral settings. |
| `ds_dataviz_regenerate` | Rebuild the chart palettes from the accent color. |
| `ds_component_delete` | Delete a component contract. |
| `component_scaffold` | Preview the source file for a component in a linked repo, or write it with write=true. |
| `pattern_list` | List the built-in page patterns. |
| `pattern_write` | Preview a page pattern for a linked repo, or write it with write=true. |
| `ds_asset_add` | Copy a local image into the design system (15 MB limit). |
| `ds_reference_attach` | Attach a design reference that the assistant sees as context. |
| `ds_reference_remove` | Remove an attached design reference. |
| `ds_import_sources` | List design systems found on this Mac that ds_import can bring in. |
| `ds_import` | Import a design system and make it active. Give exactly one of source, path or content. |
| `ds_directions_explore` | Generate three art directions from a brief, to review before ds_directions_apply. |
| `ds_directions_apply` | Apply chosen layers of an explored art direction. |
| `ds_upstream_check` | Compare a design system with an upstream copy and suggest what to take. |
| `ds_upstream_apply` | Merge upstream changes, using the suggestions from ds_upstream_check unless you override them. |
| `release_preview` | Show the next version and changelog without releasing. |
| `release_history` | List past releases, newest first. |
| `ds_visual_regression` | Compare the system's rendered specimen with its saved baseline, or save a new baseline. |
| `design_md_library` | List the DESIGN.md files of the public library that design_md_apply takes by name. |
| `design_md_plan` | Show what a DESIGN.md file would change in a design system. Changes nothing. Give exactly one of name, path or content. |
| `design_md_apply` | Apply a DESIGN.md file to a design system: its colors, type and shape become the system's token values. Give exactly one of name, path or content. |
| `app_source_select` | Choose what App Designer shows: a cloned repo or the design system sandbox. Stops any running preview. |
| `app_preview_start` | Install, build and start the selected repo in App Designer. Returns after 30 seconds at the latest; call app_preview_status until the state is running. |
| `app_preview_stop` | Stop the running App Designer preview. |
| `app_run_setting_set` | Change how App Designer runs the selected repo: folder, install, build and start commands, and page. Only the inputs you pass change; pass an empty text to clear one. Stops a running preview. |
| `app_preview_status` | Report the App Designer source, preview state, URL, view options, inspector and recent logs. |
| `app_viewport_set` | Set the live preview width: 1440, 820 or 390 pixels. A narrow window can render less. |
| `app_preview_options_set` | Set the sandbox platform target or the preview theme: dark, light or high contrast. |
| `app_snapshot` | Save a PNG of the live preview to a temporary file and return its path. |
| `app_dom_probe` | List up to 80 visible page elements with size, colors, radius and clipping. |
| `app_critique_run` | Check the live page for contrast, clipping, hit-target and geometry problems. |
| `app_critique_fix` | Stage the critique's automatic fixes as patches for review. Does not edit the repo. |
| `app_inspect_element` | Read one element's computed styles, matching tokens and violations. |
| `app_css_override` | Try a CSS variable value on the live page. Lost on reload; use ds_update_token to keep it. |
| `app_inspector_set` | Control the App Designer inspector: tab, visibility, critique pins, selected finding, click-to-inspect. It is a tab in the Assistant's dock while that dock is open at the side. |
| `app_design_preview_set` | Show the running page as it is (before) or with the project's design system applied (after). Reports each CSS custom property the system changes. The page follows later design system changes by itself. |
| `app_component_place` | Put a component of the project's design system on the running page, next to the element a CSS selector finds. It belongs to the page on show. The After side shows it; the repository does not change. |
| `app_component_remove` | Take a placed component off the page, or all of them. |
| `app_component_placements` | List the components placed on this repository's pages, each with its page, and the components that can be placed. |
| `app_capture` | See the running page. Returns a picture at any size and scroll position, or a sheet of frames down the page or over time, for scroll effects and animation. The page stays open between calls. |
| `app_interact` | Use the running page: click, hover, drag, type or press a key, then see the result as a picture. |
| `app_diagnostics` | Report the running page's console, network and GPU errors, frame rate, load time, weight, and layout problems. |
| `app_accessibility` | Check the running page against WCAG 2.2 AA and AAA: measured text contrast, names, target sizes, field edges and structure. Text over a picture is measured from the picture itself. Run it at each width and in each state of the page. |
| `repo_brief` | Read cloned repositories and return what a website can say about them: purpose, highlights, numbers, commands, pictures, colors and fonts. Each statement names its file and line. Use it before you write any copy. |
| `site_create` | Create a website in a new local folder and link it to the project, with the design system's values, a scroll engine and, for scene, a WebGPU stage. Edit its files, then run it with app_preview_start. Nothing is sent to GitHub. |
| `forge_asset_list` | List generated assets, newest first. |
| `forge_asset_get` | Return one asset with its full SVG, 3D scene or picture. |
| `forge_asset_select` | Show an asset from history on the Asset Forge screen. |
| `forge_viewport_set` | Set how the 3D viewport shows the asset on screen: view mode, camera side, turntable and pass. Changes no asset; with no input it reports the viewport. |
| `forge_tuning_set` | Set the controls of a 3D asset and save them: height, edge rounding, glow and how far the parts stand apart. The generated parts stay; exports hold the scene as tuned. With no input it reports the controls. |
| `forge_asset_refine` | Generate a changed version of an asset, wait for it and save it to history as a new asset. |
| `forge_refinements_list` | Suggest next steps for an asset, with the tool and prompt that carry each one out. |
| `forge_status` | Report whether an asset is being generated, the stage and parts of a 3D asset whose answer arrives, the last error and the asset on screen. |
| `forge_cancel` | Stop the asset being generated. |
| `forge_asset_attach` | Add an asset to a design system's bundle; replaces an entry with the same name and variant. |
| `forge_asset_export_repo` | Write an asset into the assets folder of a linked repository's local checkout. |
| `forge_asset_export` | Export an asset to a file: png, jpg or avif for a picture, svg for 2D, json for 2D or 3D. |
| `forge_asset_compare` | Say where two pictures of one scene differ, as percentages of the picture, to place buttons, labels or a mask on the part that changes. |
| `forge_image_generate` | Make a picture with an image model, save it to history and return it. Takes up to two minutes; calls can run at the same time. |
| `forge_image_models` | List the image models, what each is good at and whether its harness is installed. |
| `brand_get` | Read a design system's brand: idea, voice, rules and marks. |
| `brand_update` | Change the brand's name, line, idea, voice, rules or spacing; fields left out keep their value. |
| `brand_mark_save` | Add or change a logo, wordmark, lockup, app icon or pattern; fields left out keep their value. |
| `brand_mark_delete` | Delete a mark for good; to keep it on record, save it with status=retired. |
| `brand_character_save` | Add or change a character, to use by ID in forge_image_generate; fields left out keep their value. |
| `brand_character_delete` | Delete a character for good; its pictures stay in Asset Forge. |
| `brand_board` | Return a picture of the brand board: marks on light and dark, sizes, space, colour, type and rules. |
| `brand_export` | Write the chosen marks as SVG and PNG, with website icons and a Mac app icon; replaces files of the same name. |
| `knowledge_search` | Find design lessons: techniques with code, what works and what to avoid. Read it before designing. |
| `knowledge_save` | Record or change a design lesson. New evidence is added to what is there; other fields left out keep their value. |
| `knowledge_delete` | Delete a saved lesson; a changed built-in lesson goes back to its original. |
| `trial_suggest` | Suggest combinations of layout, medium, motion, type, palette and interaction that were not tried yet. Choices that only failed are left out. |
| `trial_save` | Plan a combination, or record how it turned out. Notes and sources are added to what is there; other fields left out keep their value. |
| `trial_list` | Show the trials, and how often each choice turned out good, neutral or bad. |
| `trial_delete` | Delete a trial. |
| `studio_state_get` | Read what the open app shows: screen, section, active project and system, model, mode and undo state. |
| `studio_navigate` | Open a screen, a Design System section, or one asset, mark, lesson or page. |
| `studio_undo` | Undo the last change in the open app. |
| `studio_redo` | Redo the last undone change in the open app. |
| `model_select` | Choose the model that answers every prompt, or auto to let the Router pick; set the chosen model's effort. |
| `router_set_override` | Choose which provider handles a specialty. |
| `router_set_mode` | Switch between Auto-Parallel and Director mode. |
| `assistant_thread_delete` | Delete a saved assistant conversation. |
| `assistant_scope_set` | Choose whether conversations belong to the active project or are global. |
| `assistant_config_set` | Change assistant timeout, history length and working folder; access mode and auto-apply are set only in the app. |
| `connector_list` | List every service with its state (not_connected, connecting, connected, needs_sign_in, unavailable or locked), how it signs in (one_click, access_key, command_line or not_offered), the reason when there is one, and its accounts; never a token. |
| `connector_connect` | Start browser sign-in for a connector in the open app, or cancel one; the person finishes it in the browser. status is waiting_for_person, connected, failed (with a failure code) or cancelled. |
| `connector_configure` | Save the public OAuth settings of a service the person added; a built-in service has none. Omitted fields keep their value and an empty value clears one. |
| `connector_disconnect` | Sign out of a connector, or of one of its accounts: delete the saved sign-in on this Mac and ask the service to end the session. Each account's outcome says whether the service was told. |
| `connector_remove_custom` | Remove a custom connector with its accounts and saved tokens. |
| `connector_account_set_default` | Choose the default account of a connector. |
| `storage_list_providers` | List storage providers, their settings and the syncs waiting for a retry. |
| `storage_configure` | Set where a storage provider syncs; omitted fields keep their value and an empty value clears one. |
| `storage_sync` | Copy a design system to a storage provider. |
| `storage_dlq_retry` | Retry the storage syncs that failed. |
