#ifndef FERRO_DESKTOP_DISPLAY_H
#define FERRO_DESKTOP_DISPLAY_H
#include <stdbool.h>
#include <stdint.h>
#include <stddef.h>
#ifdef __cplusplus
extern "C" {
#endif

typedef enum AdResult {
    AD_RESULT_OK = 0,
    AD_RESULT_ERR_PERM_DENIED = -1,
    AD_RESULT_ERR_ACTION_FAILED = -4,
    AD_RESULT_ERR_ACTION_NOT_SUPPORTED = -5,
    AD_RESULT_ERR_SNAPSHOT_NOT_FOUND = -13,
    AD_RESULT_ERR_ELEMENT_NOT_FOUND = -2,
    AD_RESULT_ERR_PLATFORM_NOT_SUPPORTED = -8,
    AD_RESULT_ERR_APP_NOT_FOUND = -3,
    AD_RESULT_ERR_STALE_REF = -6,
    AD_RESULT_ERR_TIMEOUT = -9,
    AD_RESULT_ERR_POLICY_DENIED = -14,
    AD_RESULT_ERR_NOTIFICATION_NOT_FOUND = -11,
    AD_RESULT_ERR_AMBIGUOUS_TARGET = -15,
    AD_RESULT_ERR_WINDOW_NOT_FOUND = -7,
    AD_RESULT_ERR_INVALID_ARGS = -10,
    AD_RESULT_ERR_INTERNAL = -12,
    AD_RESULT_ERR_APP_UNRESPONSIVE = -16
} AdResult;
/* The implemented subset uses agent-desktop ABI major 7 layouts.
 * Check for each optional symbol before use. */
#define AD_ABI_VERSION_MAJOR 7
uint32_t ad_abi_version(void);
AdResult ad_init(uint32_t expected_major);
struct AdAdapter;
struct AdAppList;
struct AdNotificationList;
typedef struct AdNotificationFilter {
    const char *app, *text;
    uint32_t limit;
    bool has_limit;
} AdNotificationFilter;
typedef struct AdNotificationInfo {
    uint32_t index;
    const char *app_name, *title, *body;
    char **actions;
    uint32_t action_count;
} AdNotificationInfo;
AdResult ad_list_notifications(const struct AdAdapter *adapter, const struct AdNotificationFilter *filter, struct AdNotificationList **out);
uint32_t ad_notification_list_count(const struct AdNotificationList *list);
const struct AdNotificationInfo *ad_notification_list_get(const struct AdNotificationList *list, uint32_t index);
void ad_notification_list_free(struct AdNotificationList *list);
AdResult ad_dismiss_notification(const struct AdAdapter *adapter, uint32_t index, const char *app_filter,
                                 const char *expected_app, const char *expected_title);
AdResult ad_dismiss_all_notifications(const struct AdAdapter *adapter, const char *app_filter,
                                      struct AdNotificationList **dismissed_out, struct AdNotificationList **failed_out);
void ad_dismiss_all_notifications_free(struct AdNotificationList *dismissed, struct AdNotificationList *failed);
struct AdExactWindowList;
typedef struct AdAppInfo {
    const char *name;
    uint32_t pid;
    const char *bundle_id;
} AdAppInfo;
/* List entries and their strings are borrowed until the corresponding free. */
AdResult ad_list_apps(const struct AdAdapter *adapter, struct AdAppList **out);
uint32_t ad_app_list_count(const struct AdAppList *list);
const struct AdAppInfo *ad_app_list_get(const struct AdAppList *list, uint32_t index);
void ad_app_list_free(struct AdAppList *list);
#define AD_EXACT_SURFACE_INFO_VERSION 2
#define AD_EXACT_SURFACE_INFO_SIZE 48
struct AdExactSurfaceList;
typedef struct AdSurfaceInfo {
    const char *kind, *title;
    int64_t item_count;
} AdSurfaceInfo;
typedef struct AdExactSurfaceInfo {
    uint32_t version, size;
    const char *id;
    AdSurfaceInfo surface;
    const char *unclassified;
} AdExactSurfaceInfo;
size_t ad_exact_surface_info_size(void);
AdResult ad_list_surfaces_exact(const struct AdAdapter *adapter, uint32_t pid, struct AdExactSurfaceList **out);
uint32_t ad_exact_surface_list_count(const struct AdExactSurfaceList *list);
/* Borrowed until list release. item_count is -1 when unspecified. */
const struct AdExactSurfaceInfo *ad_exact_surface_list_get(const struct AdExactSurfaceList *list, uint32_t index);
void ad_exact_surface_list_free(struct AdExactSurfaceList *list);
struct AdDisplayList;
typedef struct AdRect { double x, y, width, height; } AdRect;

/* ABI 7, 64-bit reference records. All pointers borrow caller storage.
 * An entry alone cannot establish that an element belongs to a snapshot. */
#define AD_REF_PROCESS_SIZE 4
#define AD_REF_IDENTITY_SIZE 40
#define AD_REF_GEOMETRY_SIZE 48
#define AD_STRING_SLICE_SIZE 16
#define AD_REF_CAPABILITIES_SIZE 32
#define AD_REF_SOURCE_SIZE 40
#define AD_REF_SCOPE_SIZE 32
#define AD_REF_ENTRY_SIZE 200
#define AD_EXACT_REF_ENTRY_VERSION 2
#define AD_EXACT_REF_ENTRY_SIZE 224
#define AD_MAX_REF_STATES 64
#define AD_MAX_REF_ACTIONS 32
#define AD_MAX_REF_PATH_DEPTH 128
#define AD_BOUNDS_SPACE_UNKNOWN 0
#define AD_BOUNDS_SPACE_SCREEN 1
#define AD_BOUNDS_SPACE_WINDOW 2

#if defined(__cplusplus) || (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L)
enum AdIdentifierKind : int32_t {
#else
typedef int32_t AdIdentifierKind;
enum AdIdentifierKind {
#endif
    AD_IDENTIFIER_KIND_AX_IDENTIFIER = 0,
    AD_IDENTIFIER_KIND_AX_DOM_IDENTIFIER = 1,
    AD_IDENTIFIER_KIND_AUTOMATION_ID = 2,
    AD_IDENTIFIER_KIND_RUNTIME_ID = 3,
    AD_IDENTIFIER_KIND_ATSPI_OBJECT_PATH = 4
};
#if !defined(__cplusplus) && defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
typedef enum AdIdentifierKind AdIdentifierKind;
#endif

typedef struct AdRefProcess { uint32_t pid; } AdRefProcess;
typedef struct AdRefIdentity {
    const char *role, *name, *value, *description, *native_id;
} AdRefIdentity;
typedef struct AdRefGeometry {
    struct AdRect bounds;
    uint64_t bounds_hash;
    bool has_bounds, has_bounds_hash;
    int32_t bounds_space;
} AdRefGeometry;
typedef struct AdStringSlice {
    const char *const *items;
    size_t count;
} AdStringSlice;
typedef struct AdRefCapabilities {
    struct AdStringSlice states, available_actions;
} AdRefCapabilities;
typedef struct AdRefSource {
    const char *app, *window_id, *window_title;
    uint64_t window_bounds_hash;
    int32_t surface;
    bool has_window_bounds_hash;
} AdRefSource;
typedef struct AdRefScope {
    const char *root_ref;
    const uint32_t *path;
    size_t path_count;
    bool path_is_absolute;
} AdRefScope;
typedef struct AdRefEntry {
    struct AdRefProcess process;
    struct AdRefIdentity identity;
    struct AdRefGeometry geometry;
    struct AdRefCapabilities capabilities;
    struct AdRefSource source;
    struct AdRefScope scope;
} AdRefEntry;
typedef struct AdExactRefEntry {
    uint32_t version, size;
    struct AdRefEntry entry;
    const char *process_instance;
    int32_t identifier_kind;
} AdExactRefEntry;
#if defined(__cplusplus) && __cplusplus >= 201103L
#define FERRO_REF_ASSERT(expr) static_assert((expr), #expr)
#elif defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L
#define FERRO_REF_ASSERT(expr) _Static_assert((expr), #expr)
#endif
#ifdef FERRO_REF_ASSERT
FERRO_REF_ASSERT(sizeof(AdRefProcess) == AD_REF_PROCESS_SIZE);
FERRO_REF_ASSERT(sizeof(AdRefIdentity) == AD_REF_IDENTITY_SIZE);
FERRO_REF_ASSERT(sizeof(AdRefGeometry) == AD_REF_GEOMETRY_SIZE);
FERRO_REF_ASSERT(sizeof(AdStringSlice) == AD_STRING_SLICE_SIZE);
FERRO_REF_ASSERT(sizeof(AdRefCapabilities) == AD_REF_CAPABILITIES_SIZE);
FERRO_REF_ASSERT(sizeof(AdRefSource) == AD_REF_SOURCE_SIZE);
FERRO_REF_ASSERT(sizeof(AdRefScope) == AD_REF_SCOPE_SIZE);
FERRO_REF_ASSERT(sizeof(AdRefEntry) == AD_REF_ENTRY_SIZE);
FERRO_REF_ASSERT(offsetof(AdRefEntry, process) == 0);
FERRO_REF_ASSERT(offsetof(AdRefEntry, identity) == 8);
FERRO_REF_ASSERT(offsetof(AdRefEntry, geometry) == 48);
FERRO_REF_ASSERT(offsetof(AdRefEntry, capabilities) == 96);
FERRO_REF_ASSERT(offsetof(AdRefEntry, source) == 128);
FERRO_REF_ASSERT(offsetof(AdRefEntry, scope) == 168);
FERRO_REF_ASSERT(sizeof(AdExactRefEntry) == AD_EXACT_REF_ENTRY_SIZE);
FERRO_REF_ASSERT(offsetof(AdExactRefEntry, version) == 0);
FERRO_REF_ASSERT(offsetof(AdExactRefEntry, size) == 4);
FERRO_REF_ASSERT(offsetof(AdExactRefEntry, entry) == 8);
FERRO_REF_ASSERT(offsetof(AdExactRefEntry, process_instance) == 208);
FERRO_REF_ASSERT(offsetof(AdExactRefEntry, identifier_kind) == 216);
#undef FERRO_REF_ASSERT
#endif
size_t ad_ref_entry_size(void);
size_t ad_exact_ref_entry_size(void);

#define AD_DISPLAY_INFO_VERSION 1
#define AD_DISPLAY_INFO_SIZE 64
typedef struct AdDisplayInfo {
    uint32_t version, size;
    const char *id;
    AdRect bounds;
    bool is_primary;
    double scale;
} AdDisplayInfo;

#define AD_EXACT_WINDOW_INFO_VERSION 2
#define AD_EXACT_WINDOW_INFO_SIZE 96
#define AD_MAX_STRING_BYTES (1024 * 1024)
typedef struct AdWindowInfo {
    const char *id, *title, *app_name;
    uint32_t pid;
    AdRect bounds;
    bool has_bounds, is_focused;
} AdWindowInfo;
typedef struct AdExactWindowInfo {
    uint32_t version, size;
    AdWindowInfo window;
    const char *process_instance;
    bool accessible;
} AdExactWindowInfo;
/* Close one exact running app. Force skips graceful shutdown. */
AdResult ad_close_app(const struct AdAdapter *adapter, const char *id, bool force);
/* Launch by app name or bundle identifier, or attach to a running app. The caller
 * owns all four strings until ad_release_exact_window_fields. */
AdResult ad_launch_app_exact(const struct AdAdapter *adapter, const char *id,
                             uint64_t timeout_ms, struct AdExactWindowInfo *out);
void ad_release_exact_window_fields(struct AdExactWindowInfo *win);
AdResult ad_list_windows_exact(const struct AdAdapter *adapter, const char *app_filter,
                               bool focused_only, struct AdExactWindowList **out);
uint32_t ad_exact_window_list_count(const struct AdExactWindowList *list);
const struct AdExactWindowInfo *ad_exact_window_list_get(const struct AdExactWindowList *list, uint32_t index);
void ad_exact_window_list_free(struct AdExactWindowList *list);
typedef enum AdScreenshotKind { AD_SCREENSHOT_KIND_SCREEN = 0, AD_SCREENSHOT_KIND_FULL_SCREEN = 2 } AdScreenshotKind;
typedef struct AdScreenshotTarget { int32_t kind; uint64_t screen_index; } AdScreenshotTarget;
typedef enum AdImageFormat { AD_IMAGE_FORMAT_PNG = 0, AD_IMAGE_FORMAT_JPG = 1 } AdImageFormat;
struct AdImageBuffer;
AdResult ad_screenshot(const struct AdAdapter *adapter, const AdScreenshotTarget *target, struct AdImageBuffer **out);
AdResult ad_screenshot_window_exact(const struct AdAdapter *adapter, const AdExactWindowInfo *window, struct AdImageBuffer **out);
/* Bytes are borrowed until the caller frees the image. */
const uint8_t *ad_image_buffer_data(const struct AdImageBuffer *image);
uint64_t ad_image_buffer_size(const struct AdImageBuffer *image);
uint32_t ad_image_buffer_width(const struct AdImageBuffer *image);
uint32_t ad_image_buffer_height(const struct AdImageBuffer *image);
AdImageFormat ad_image_buffer_format(const struct AdImageBuffer *image);
double ad_image_buffer_scale_factor(const struct AdImageBuffer *image);
void ad_image_buffer_free(struct AdImageBuffer *image);

struct AdAdapter *ad_adapter_create(void);
struct AdAdapter *ad_adapter_create_with_session(const char *session);
void ad_adapter_destroy(struct AdAdapter *adapter);
/* Nonprompting preflight. Free the returned status string with ad_free_string. */
AdResult ad_check_permissions(const struct AdAdapter *adapter);
/* Read the adapter session's newest matching events. Negative limits
 * select 500, zero selects all. Free any non-null output with ad_free_string. */
/* Pass NULL to clear. The message is borrowed for this call only. Callbacks
 * may run concurrently. Keep code loaded until callers have returned. */
AdResult ad_set_log_callback(void (*callback)(int32_t level, const char *msg));
AdResult ad_trace_export(const struct AdAdapter *adapter, int32_t limit,
                         const char *out_path, char **out);
AdResult ad_trace_show(const struct AdAdapter *adapter, int32_t limit,
                       const char *event_prefix, char **out);
AdResult ad_status(const struct AdAdapter *adapter, char **out);
typedef enum AdSnapshotSurface {
    AD_SNAPSHOT_SURFACE_WINDOW = 0,
    AD_SNAPSHOT_SURFACE_FOCUSED = 1,
    AD_SNAPSHOT_SURFACE_MENU = 2,
    AD_SNAPSHOT_SURFACE_MENUBAR = 3,
    AD_SNAPSHOT_SURFACE_SHEET = 4,
    AD_SNAPSHOT_SURFACE_POPOVER = 5,
    AD_SNAPSHOT_SURFACE_ALERT = 6,
    AD_SNAPSHOT_SURFACE_DESKTOP = 7,
    AD_SNAPSHOT_SURFACE_TASKBAR = 8,
    AD_SNAPSHOT_SURFACE_SYSTEM_TRAY = 9,
    AD_SNAPSHOT_SURFACE_QUICK_SETTINGS = 10,
    AD_SNAPSHOT_SURFACE_NOTIFICATION_CENTER = 11,
    AD_SNAPSHOT_SURFACE_TOOLBAR = 12,
    AD_SNAPSHOT_SURFACE_DOCK = 13,
    AD_SNAPSHOT_SURFACE_SPOTLIGHT = 14,
    AD_SNAPSHOT_SURFACE_MENU_BAR_EXTRAS = 15,
    AD_SNAPSHOT_SURFACE_SYSTEM_TRAY_OVERFLOW = 16,
    AD_SNAPSHOT_SURFACE_START_MENU = 17,
    AD_SNAPSHOT_SURFACE_ACTION_CENTER = 18
} AdSnapshotSurface;
/* Free every non-null result with ad_free_string, including command errors.
 * Invalid ABI arguments return no string. NULL app selects the frontmost app. */
AdResult ad_snapshot(const struct AdAdapter *adapter, const char *app, int32_t surface,
                     uint8_t max_depth, bool interactive_only, bool compact, char **out);
size_t ad_exact_window_info_size(void);
size_t ad_display_info_size(void);

#define AD_WAIT_ARGS_SIZE 104
#define AD_WAIT_MODE_SIZE 48
#define AD_WAIT_PREDICATE_SIZE 40
#define AD_WAIT_SCOPE_SIZE 16
#define AD_WAIT_SURFACE_MODES_SIZE 3
typedef struct AdOptionalU64 { uint64_t value; bool present; } AdOptionalU64;
typedef struct AdOptionalUsize { size_t value; bool present; } AdOptionalUsize;
typedef struct AdWaitSurfaceModes { bool menu, menu_closed, notification; } AdWaitSurfaceModes;
typedef struct AdWaitMode {
    AdOptionalU64 pause;
    const char *element, *window, *text;
    AdWaitSurfaceModes surfaces;
} AdWaitMode;
typedef struct AdWaitPredicate {
    const char *predicate, *value, *action;
    AdOptionalUsize count;
} AdWaitPredicate;
typedef struct AdWaitScope { uint64_t timeout_ms; const char *app; } AdWaitScope;
typedef struct AdWaitArgs {
    AdWaitMode mode;
    AdWaitPredicate predicate;
    AdWaitScope scope;
} AdWaitArgs;
size_t ad_wait_args_size(void);
/* Zero-initialize args. Set timeout_ms explicitly for condition waits.
 * Release any non-null output, even on command failure, with ad_free_string.
 * Notification waits compare against the initial visible rows. */
AdResult ad_wait(const struct AdAdapter *adapter, const struct AdWaitArgs *args, char **out);
AdResult ad_version(char **out);
/* Read returns an owned UTF-8 string, empty for missing text. Release it
 * with ad_free_string. Writes replace all pasteboard formats. */
AdResult ad_get_clipboard(const struct AdAdapter *adapter, char **out);
AdResult ad_set_clipboard(const struct AdAdapter *adapter, const char *text);
AdResult ad_clear_clipboard(const struct AdAdapter *adapter);
void ad_free_string(char *value);
AdResult ad_list_displays(const struct AdAdapter *adapter, struct AdDisplayList **out);
uint32_t ad_display_list_count(const struct AdDisplayList *list);
/* Borrowed records and IDs remain valid until ad_display_list_free. */
const AdDisplayInfo *ad_display_list_get(const struct AdDisplayList *list, uint32_t index);
void ad_display_list_free(struct AdDisplayList *list);
AdResult ad_last_error_code(void);
/* The message is borrowed until the next failure on the calling thread. */
const char *ad_last_error_message(void);
/* Optional error fields follow the same per-thread lifetime. */
const char *ad_last_error_suggestion(void);
const char *ad_last_error_details(void);
const char *ad_last_error_platform_detail(void);
#define AD_DELIVERY_SEMANTICS_SIZE 8
typedef enum AdDeliveryDisposition {
    AD_DELIVERY_DISPOSITION_UNKNOWN = 0, AD_DELIVERY_DISPOSITION_NOT_DELIVERED = 1,
    AD_DELIVERY_DISPOSITION_DELIVERY_UNCERTAIN = 2, AD_DELIVERY_DISPOSITION_DELIVERED_UNVERIFIED = 3,
    AD_DELIVERY_DISPOSITION_DELIVERED_VERIFIED = 4
} AdDeliveryDisposition;
typedef enum AdRetryDisposition {
    AD_RETRY_DISPOSITION_UNKNOWN = 0, AD_RETRY_DISPOSITION_SAFE = 1, AD_RETRY_DISPOSITION_UNSAFE = 2
} AdRetryDisposition;
typedef struct AdDeliverySemantics { int32_t delivery, retry; } AdDeliverySemantics;
typedef enum AdActionKind {
    AD_ACTION_KIND_CLICK = 0,
    AD_ACTION_KIND_DOUBLE_CLICK = 1,
    AD_ACTION_KIND_RIGHT_CLICK = 2,
    AD_ACTION_KIND_TRIPLE_CLICK = 3,
    AD_ACTION_KIND_SET_VALUE = 4,
    AD_ACTION_KIND_SET_FOCUS = 5,
    AD_ACTION_KIND_EXPAND = 6,
    AD_ACTION_KIND_COLLAPSE = 7,
    AD_ACTION_KIND_SELECT = 8,
    AD_ACTION_KIND_TOGGLE = 9,
    AD_ACTION_KIND_CHECK = 10,
    AD_ACTION_KIND_UNCHECK = 11,
    AD_ACTION_KIND_SCROLL = 12,
    AD_ACTION_KIND_SCROLL_TO = 13,
    AD_ACTION_KIND_PRESS_KEY = 14,
    AD_ACTION_KIND_KEY_DOWN = 15,
    AD_ACTION_KIND_KEY_UP = 16,
    AD_ACTION_KIND_TYPE_TEXT = 17,
    AD_ACTION_KIND_CLEAR = 18,
    AD_ACTION_KIND_HOVER = 19,
    AD_ACTION_KIND_DRAG = 20
} AdActionKind;
typedef enum AdDirection {
    AD_DIRECTION_UP = 0,
    AD_DIRECTION_DOWN = 1,
    AD_DIRECTION_LEFT = 2,
    AD_DIRECTION_RIGHT = 3
} AdDirection;
typedef enum AdModifier {
    AD_MODIFIER_META = 0,
    AD_MODIFIER_CTRL = 1,
    AD_MODIFIER_ALT = 2,
    AD_MODIFIER_SHIFT = 3
} AdModifier;
typedef enum AdPolicyKind {
    AD_POLICY_KIND_HEADLESS = 0,
    AD_POLICY_KIND_FOCUS_FALLBACK = 1,
    AD_POLICY_KIND_HEADED = 2
} AdPolicyKind;
#define AD_MODIFIER_CMD 0
#define AD_ACTION_SIZE 96
#define AD_DRAG_PARAMS_SIZE 48
#define AD_ELEMENT_STATE_SIZE 32
#define AD_ACTION_STEP_SIZE 32
#define AD_ACTION_RESULT_SIZE 56
typedef struct AdScrollParams { int32_t direction; uint32_t amount; } AdScrollParams;
typedef struct AdPoint { double x, y; } AdPoint;
typedef int32_t AdMouseButton;
enum { AD_MOUSE_BUTTON_LEFT=0, AD_MOUSE_BUTTON_RIGHT=1, AD_MOUSE_BUTTON_MIDDLE=2 };
typedef int32_t AdMouseEventKind;
enum { AD_MOUSE_EVENT_KIND_MOVE=0, AD_MOUSE_EVENT_KIND_DOWN=1,
       AD_MOUSE_EVENT_KIND_UP=2, AD_MOUSE_EVENT_KIND_CLICK=3 };
typedef struct AdMouseEvent {
    int32_t kind;
    AdPoint point;
    int32_t button;
    uint32_t click_count;
} AdMouseEvent;
AdResult ad_mouse_wheel(const struct AdAdapter *adapter, struct AdPoint point, double delta_x, double delta_y, uint32_t modifier_mask);
AdResult ad_mouse_event(const struct AdAdapter *adapter, const struct AdMouseEvent *event);
AdResult ad_mouse_event_with_modifiers(const struct AdAdapter *adapter, const struct AdMouseEvent *event,
                                       const int32_t *modifiers, uint32_t modifier_count);
typedef struct AdDragParams { AdPoint from, to; uint64_t duration_ms, drop_delay_ms; } AdDragParams;
AdResult ad_drag(const struct AdAdapter *adapter, const struct AdDragParams *params);
typedef struct AdKeyCombo {
    const char *key;
    const int32_t *modifiers;
    uint32_t modifier_count;
} AdKeyCombo;
typedef struct AdAction {
    int32_t kind;
    const char *text;
    AdScrollParams scroll;
    AdKeyCombo key;
    AdDragParams drag;
} AdAction;
typedef struct AdElementState {
    const char *role;
    char **states;
    uint32_t state_count;
    const char *value;
} AdElementState;
typedef struct AdActionStep {
    const char *label, *outcome;
    int32_t mechanism;
    bool has_mechanism, verified, has_verified;
    uint64_t _reserved;
} AdActionStep;
typedef struct AdActionResult {
    const char *action, *ref_id;
    AdElementState *post_state;
    AdActionStep *steps;
    uint32_t step_count;
    const char *details_json;
    AdDeliverySemantics disposition;
} AdActionResult;
typedef struct AdNotificationIdentity { const char *app, *title; } AdNotificationIdentity;
typedef struct AdNotificationActionRequest {
    uint32_t index;
    int32_t policy;
    const char *action_name;
    AdNotificationIdentity identity;
} AdNotificationActionRequest;
AdResult ad_notification_action(const struct AdAdapter *adapter, const struct AdNotificationActionRequest *request, struct AdActionResult *out);
#define AD_FIND_QUERY_VERSION 1
#define AD_FIND_QUERY_SIZE 112
#define AD_FIND_CONTROL_SIZE 24
#define AD_FIND_SELECTION_SIZE 8
#define AD_FIND_IDENTITY_SIZE 40
#define AD_FIND_FILTER_SIZE 88
#define AD_FIND_STATE_PREDICATE_SIZE 16
#define AD_FIND_STATE_SLICE_SIZE 16
typedef int32_t AdFindSelectionKind;
enum {
    AD_FIND_SELECTION_KIND_STRICT = 0,
    AD_FIND_SELECTION_KIND_FIRST = 1,
    AD_FIND_SELECTION_KIND_LAST = 2,
    AD_FIND_SELECTION_KIND_NTH = 3
};
typedef struct AdFindSelection { int32_t kind; uint32_t nth; } AdFindSelection;
typedef struct AdFindControl {
    uint32_t version;
    AdFindSelection selection;
    uint64_t timeout_ms;
} AdFindControl;
typedef struct AdFindIdentity {
    const char *role, *name, *description, *native_id, *value;
} AdFindIdentity;
typedef struct AdFindStatePredicate { const char *token; int32_t expected; } AdFindStatePredicate;
typedef struct AdFindStateSlice { const AdFindStatePredicate *items; size_t count; } AdFindStateSlice;
typedef struct AdFindFilter {
    AdFindIdentity identity;
    const char *has_text;
    AdFindStateSlice states;
    const struct AdFindQuery *has, *has_not;
    bool exact;
} AdFindFilter;
typedef struct AdFindQuery { AdFindControl control; AdFindFilter filter; } AdFindQuery;

/* Read focused, disabled, enabled or selected in a live exact window.
 * Identity filters only. Unsupported compound predicates fail closed.
 * Output is cleared on failure. No persistent reference is issued. */
AdResult ad_is_exact(const struct AdAdapter *adapter, const AdExactWindowInfo *win,
                     const AdFindQuery *query, const char *property, bool *out);

typedef enum AdWindowOpKind {
    AD_WINDOW_OP_KIND_RESIZE = 0, AD_WINDOW_OP_KIND_MOVE = 1,
    AD_WINDOW_OP_KIND_MINIMIZE = 2, AD_WINDOW_OP_KIND_MAXIMIZE = 3,
    AD_WINDOW_OP_KIND_RESTORE = 4
} AdWindowOpKind;
typedef struct AdWindowOp {
    int32_t kind;
    double width, height, x, y;
} AdWindowOp;

/* RESTORE clears minimization. Keep the exact window record alive until return. */
AdResult ad_focus_window_exact(const struct AdAdapter *adapter, const AdExactWindowInfo *win);
AdResult ad_window_op_exact(const struct AdAdapter *adapter, const AdExactWindowInfo *win, AdWindowOp op);

typedef struct AdNodeContent {
    const char *ref_id, *role, *name, *value, *description, *hint;
} AdNodeContent;
typedef struct AdNodePresentation {
    char **states;
    AdRect bounds;
    uint32_t state_count;
    bool has_bounds;
} AdNodePresentation;
typedef struct AdNodeRelation {
    int32_t parent_index;
    uint32_t child_start, child_count;
} AdNodeRelation;
typedef struct AdNode {
    AdNodeContent content;
    AdNodePresentation presentation;
    AdNodeRelation relation;
} AdNode;
typedef struct AdNodeTree { AdNode *nodes; uint32_t count; } AdNodeTree;
typedef struct AdTreeOptions {
    uint8_t max_depth;
    bool include_bounds, interactive_only, compact;
    int32_t surface;
} AdTreeOptions;

/* All node pointers belong to the tree. Release once with ad_free_tree. */
AdResult ad_get_tree_exact(const struct AdAdapter *adapter, const AdExactWindowInfo *win,
                           const AdTreeOptions *options, AdNodeTree *out);
void ad_free_tree(AdNodeTree *tree);

typedef struct AdNativeHandle { const void *ptr; } AdNativeHandle;
AdResult ad_find_exact(const struct AdAdapter *adapter, const AdExactWindowInfo *win,
                       const AdFindQuery *query, AdNativeHandle *out_handle);
AdResult ad_get(const struct AdAdapter *adapter, const AdNativeHandle *handle,
                const char *property, char **out);
AdResult ad_free_handle(const struct AdAdapter *adapter, AdNativeHandle *handle);
/* Both operations clear their output before validation. A well-formed
 * descriptor returns AD_RESULT_ERR_ACTION_NOT_SUPPORTED without input.
 * Use a retained snapshot reference with ad_execute_by_ref to act. */
AdResult ad_resolve_element_exact(const struct AdAdapter *adapter,
                                  const struct AdExactRefEntry *entry,
                                  struct AdNativeHandle *out);
AdResult ad_execute_ref_action_exact_with_policy(const struct AdAdapter *adapter,
                                                 const struct AdExactRefEntry *entry,
                                                 const struct AdAction *action,
                                                 int32_t policy,
                                                 struct AdActionResult *out);
/* Native handles stay on their issuing thread. Release a successful result
 * with ad_free_action_result before reusing its storage. */
AdResult ad_execute_action(const struct AdAdapter *adapter, const AdNativeHandle *handle,
                           const AdAction *action, AdActionResult *out);
AdResult ad_execute_action_with_policy(const struct AdAdapter *adapter, const AdNativeHandle *handle,
                                       const AdAction *action, int32_t policy, AdActionResult *out);
void ad_free_action_result(AdActionResult *result);
size_t ad_action_size(void);
size_t ad_drag_params_size(void);
size_t ad_element_state_size(void);
size_t ad_action_step_size(void);
size_t ad_action_result_size(void);
/* Zero-initialize action. Free each non-null JSON result with ad_free_string,
 * including command failures. -1 uses 5000 ms and 0 makes a single attempt. */
AdResult ad_execute_by_ref(const struct AdAdapter *adapter, const char *ref_id,
                           const struct AdAction *action, int32_t policy, char **out);
AdResult ad_execute_by_ref_timeout(const struct AdAdapter *adapter, const char *ref_id,
                                   const struct AdAction *action, int32_t policy,
                                   int64_t timeout_ms, char **out);
AdResult ad_last_error_delivery_semantics(struct AdDeliverySemantics *out);

#ifdef __cplusplus
}
#endif
#endif
