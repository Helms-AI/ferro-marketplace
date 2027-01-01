# Ferro Designer

Design systems, from a first color to a pull request.

Your agent can make a design system, check its contrast, compare it with your code and prepare the fix.

The plugin has the tools, not the app. A few tools need the app’s window, and say so. [Build the app](https://github.com/Helms-AI/ferro-designer) if you want to watch.

In 0.3.0, most exports from the tools hold Ferro’s colors instead of yours. `web-css` and `dtcg-2025` are right.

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
| Version | 0.3.0 |
| Works on | macOS on Apple silicon |
| Brings | A guide and 147 tools |
| Made from | [`b3a7f8b`](https://github.com/Helms-AI/ferro-designer/commit/b3a7f8b) in [Helms-AI/ferro-designer](https://github.com/Helms-AI/ferro-designer) |

## All 147 tools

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
| `assistant_thread_clear` | Clear messages in the active or specified persisted assistant thread. |
| `layout_panel_set` | Configure assistant dock edge, pin state, and persisted splitter panel sizes. |
| `connector_list` | List official, MDM, and custom OAuth/MCP services and linked metadata-only accounts. |
| `connector_add_custom` | Register a custom OAuth or MCP service in the shared connector registry. |
| `connector_discover_oauth` | Discover RFC 9728 / RFC 8414 OAuth endpoints for an issuer or MCP URL (requires --allow-connector-network). |
| `mobbin_search` | Search Mobbin reference screens via active MCP bridge or OAuth lease. |
| `ds_get` | Read a design system: tokens, type styles, components, guardrails and other rules, with counts and lock. |
| `ds_upsert_component` | Create a component contract, or change only the given fields of an existing one. |
| `release_cut` | Cut a SemVer release: save the version, lock and agent files, sync connected storage and optionally open repository sync PRs. |
| `forge_object_3d` | Generate a 2D or 3D asset with a local AI harness, using the active design system and current asset, and save it to Asset Forge history. |
| `assistant_ask` | Ask the routed design assistant. |
| `wizard_start` | Start a guided wizard and return its first question, options and controls. |
| `wizard_get` | Read a wizard's current question, options, controls and draft, and list saved sessions. |
| `wizard_step` | Answer the wizard's current question and return the next one. |
| `wizard_control_set` | Change one control of the wizard's current step and update the draft. |
| `wizard_back` | Undo the wizard's last answer and return to that question. |
| `wizard_apply` | Write a wizard's draft to the active design system, with its emblem and new project if it has them. |
| `repo_patch_list` | List staged repository patches with their content. |
| `repo_patch_dismiss` | Dismiss one staged patch, or all of them. |
| `repo_patch_apply` | Apply one staged patch to its file in the local clone. |
| `repo_patch_open_pr` | Commit the drift or critique fix for one repository to a branch and open a GitHub pull request. |
| `project_select` | Make a project the active one. |
| `project_bind_design_system` | Bind a design system to a project. |
| `project_delete` | Delete a project from Ferro Designer. |
| `project_audit` | Scan every cloned repository in a project for design drift. |
| `project_heal_drift` | Build drift fixes for every cloned repository in a project and stage them for review. |
| `project_sync_design` | Commit design tokens to a branch and open a GitHub pull request for one, several or all linked repositories. |
| `ds_adopt_from_repo` | Create a design system from a cloned repository's existing styles and optionally bind it to the project. |
| `repo_status` | Show clone, platform, sync and pull request status for linked repositories. |
| `repo_diff_preview` | Preview the token file change that a sync would make in a cloned repository. |
| `repo_clone` | Clone a GitHub repository into a new folder and link it, or link a folder that is already cloned. |
| `repo_update` | Change a linked repository's platform, token file path or local folder. |
| `repo_redetect_stack` | Detect a cloned repository's platform and token file path again. |
| `repo_unlink` | Remove a repository from a project. |
| `repo_recommendations_list` | List GitHub repositories that may belong in a project. |
| `repo_recommendation_dismiss` | Hide a recommended repository, or show all hidden ones again. |
| `github_auth_status` | Show the signed-in GitHub account and other available accounts. |
| `github_account_switch` | Switch the active GitHub CLI account. |
| `github_repos_list` | List GitHub repositories the signed-in account can use. |
| `github_repo_create` | Create a GitHub repository, link it to a project and optionally clone it. |
| `ds_list` | List every design system with its version, counts and which one is active. |
| `ds_files_list` | List the files in a design system bundle. |
| `ds_principles_update` | Replace, add or remove design principles. |
| `ds_token_delete` | Delete a token and its light and dark overrides. |
| `ds_tonal_ramp_apply` | Generate an OKLCH tonal ramp from one color and save its stops as primitive tokens. |
| `ds_theme_twins_derive` | Derive matching dark and light semantic colors from a brand color and save them. |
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
| `ds_import` | Import a design system and make it active. |
| `ds_directions_explore` | Generate three art directions from a brief, to review before ds_directions_apply. |
| `ds_directions_apply` | Apply chosen layers of an explored art direction. |
| `ds_upstream_check` | Compare a design system with an upstream copy and suggest what to take. |
| `ds_upstream_apply` | Merge upstream changes, using the suggestions from ds_upstream_check unless you override them. |
| `release_preview` | Show the next version and changelog without releasing. |
| `release_history` | List past releases, newest first. |
| `ds_visual_regression` | Compare the system's rendered specimen with its saved baseline, or save a new baseline. |
| `app_source_select` | Choose what App Designer shows: a cloned repo or the design system sandbox. |
| `app_preview_start` | Run the selected repo's local preview in App Designer and wait for its page. |
| `app_preview_stop` | Stop the running App Designer preview. |
| `app_preview_status` | Report the App Designer source, preview state, URL, view options, inspector and recent logs. |
| `app_viewport_set` | Set the live preview width: 1440, 820 or 390 pixels. |
| `app_preview_options_set` | Set the sandbox platform target or the light/dark theme. |
| `app_snapshot` | Save a PNG of the live preview to a temporary file and return its path. |
| `app_dom_probe` | List up to 80 visible page elements with size, colors, radius and clipping. |
| `app_critique_run` | Check the live page for contrast, clipping, hit-target and geometry problems. |
| `app_critique_fix` | Stage the critique's automatic fixes as patches for review. |
| `app_inspect_element` | Read one element's computed styles, matching tokens and violations. |
| `app_css_override` | Try a CSS variable value on the live page. |
| `app_inspector_set` | Control the App Designer inspector: tab, visibility, critique pins, selected finding, click-to-inspect. |
| `forge_asset_list` | List generated assets, newest first. |
| `forge_asset_get` | Return one asset with its full SVG or 3D scene. |
| `forge_asset_select` | Show an asset from history on the Asset Forge screen. |
| `forge_asset_refine` | Generate a changed version of an asset, wait for it and save it to history as a new asset. |
| `forge_refinements_list` | Suggest next steps for an asset, with the tool and prompt that carry each one out. |
| `forge_status` | Report whether an asset is being generated, the last error and the asset on screen. |
| `forge_cancel` | Stop the asset being generated. |
| `forge_asset_attach` | Add an asset to a design system's bundle; replaces an entry with the same name and variant. |
| `forge_asset_export_repo` | Write an asset into the assets folder of a linked repository's local checkout. |
| `forge_asset_export` | Export an asset to a file: svg for 2D, json for 2D or 3D. |
| `studio_state_get` | Read what the open app shows: screen, section, active project and system, model, mode and undo state. |
| `studio_navigate` | Open a screen, or a Design System section. |
| `studio_undo` | Undo the last change in the open app. |
| `studio_redo` | Redo the last undone change in the open app. |
| `model_select` | Choose the assistant's model, its effort, or both. |
| `router_set_override` | Choose which provider handles a specialty. |
| `router_set_mode` | Switch between Auto-Parallel and Director mode. |
| `assistant_thread_delete` | Delete a saved assistant conversation. |
| `assistant_scope_set` | Choose whether conversations belong to the active project or are global. |
| `assistant_config_set` | Change assistant timeout, history length and working folder; access mode and auto-apply are set only in the app. |
| `connector_connect` | Start browser sign-in for a connector in the open app, or cancel one; the person finishes it in the browser. |
| `connector_configure` | Save a connector's public OAuth settings; omitted fields keep their value and an empty value clears one. |
| `connector_disconnect` | Sign out of a connector, or of one of its accounts, and delete the saved token. |
| `connector_remove_custom` | Remove a custom connector with its accounts and saved tokens. |
| `connector_account_set_default` | Choose the default account of a connector. |
| `storage_list_providers` | List storage providers, their settings and the syncs waiting for a retry. |
| `storage_configure` | Set where a storage provider syncs; omitted fields keep their value and an empty value clears one. |
| `storage_sync` | Copy a design system to a storage provider. |
| `storage_dlq_retry` | Retry the storage syncs that failed. |
