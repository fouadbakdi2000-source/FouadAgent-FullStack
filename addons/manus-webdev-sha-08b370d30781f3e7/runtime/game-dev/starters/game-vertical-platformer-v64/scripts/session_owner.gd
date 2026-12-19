extends Node2D

var overlays: Dictionary = {}
var previous_pause := false
var overlay_focus: Dictionary = {}
var session_ui: CanvasLayer
var reduced_motion := false
const SETTINGS_PATH := "user://vertical_platformer_accessibility.cfg"

func _enter_tree() -> void:
    _apply_window_design_size()
    get_window().size_changed.connect(_on_window_resized)

func _on_window_resized() -> void:
    _apply_window_design_size()
    _refresh_safe_area.call_deferred()

func _apply_window_design_size() -> void:
    var window := get_window()
    if window.content_scale_mode != Window.CONTENT_SCALE_MODE_CANVAS_ITEMS:
        return
    var physical := Vector2(window.size)
    if OS.has_feature("web"):
        var payload: Variant = JSON.parse_string(str(JavaScriptBridge.eval("JSON.stringify(window.__manusSafeInsets || {})", true)))
        if payload is Dictionary and float(payload.get("cssWidth", 0)) > 0 and float(payload.get("cssHeight", 0)) > 0:
            physical = Vector2(float(payload.cssWidth), float(payload.cssHeight))
    var design := Vector2i(390, 844) if physical.y > physical.x else Vector2i(1280, 720)
    # A short landscape phone gets readable UI without shrinking 720px to 390px.
    var phone_landscape := physical.x >= physical.y and physical.y <= 500 and physical.x <= 1000
    if phone_landscape:
        design = Vector2i(960, 444)
    # Clamp phone design dimensions so 52px controls stay >=44 CSS px on small phones (e.g. 640x360, 667x375, 360x640).
    if physical.y > physical.x or phone_landscape:
        var max_w := maxi(320, floori(physical.x / 0.86))
        var max_h := maxi(320, floori(physical.y / 0.86))
        design = Vector2i(mini(design.x, max_w), mini(design.y, max_h))
    if window.content_scale_size != design:
        window.content_scale_size = design

var safe_insets := Vector4.ZERO
var touch_mode := OS.has_feature("mobile") or OS.has_feature("android") or OS.has_feature("ios")
var _safe_callback: JavaScriptObject

func safe_rect() -> Rect2:
    var size := get_viewport_rect().size
    return Rect2(Vector2(safe_insets.x, safe_insets.y), Vector2(maxf(1, size.x - safe_insets.x - safe_insets.z), maxf(1, size.y - safe_insets.y - safe_insets.w)))

func _refresh_safe_area(_arguments: Array = []) -> void:
    var size := get_viewport_rect().size
    safe_insets = Vector4.ZERO
    if OS.has_feature("web"):
        var payload: Variant = JSON.parse_string(str(JavaScriptBridge.eval("JSON.stringify(window.__manusSafeInsets || {})", true)))
        if payload is Dictionary:
            var css := Vector2(maxf(1, float(payload.get("cssWidth", size.x))), maxf(1, float(payload.get("cssHeight", size.y))))
            safe_insets = Vector4(float(payload.get("left", 0)) * size.x / css.x, float(payload.get("top", 0)) * size.y / css.y, float(payload.get("right", 0)) * size.x / css.x, float(payload.get("bottom", 0)) * size.y / css.y)
    elif OS.has_feature("android") or OS.has_feature("ios"):
        var area := DisplayServer.get_display_safe_area()
        var screen := Vector2(DisplayServer.screen_get_size())
        if area.has_area() and screen.x > 0 and screen.y > 0:
            safe_insets = Vector4(area.position.x * size.x / screen.x, area.position.y * size.y / screen.y, (screen.x - area.end.x) * size.x / screen.x, (screen.y - area.end.y) * size.y / screen.y)
    queue_redraw()
    if session_ui != null: session_ui._layout()

func _set_touch_mode(value: bool) -> void:
    if value == touch_mode: return
    touch_mode = value
    if "input_method" in self: set("input_method", "touch" if value else "keyboard")
    queue_redraw()
    if session_ui != null:
        session_ui.refresh_input_copy()

func mobile_text(key: String) -> String:
    var variant := key + ".touch"
    return I18n.t(variant) if touch_mode and I18n.catalog_keys("en").has(variant) else I18n.t(key)

func _input(event: InputEvent) -> void:
    if event is InputEventScreenTouch or event is InputEventScreenDrag:
        _set_touch_mode(true)
    elif (event is InputEventKey and event.physical_keycode != KEY_NONE) or event is InputEventJoypadButton or event is InputEventJoypadMotion or (event is InputEventMouseButton and event.device != InputEvent.DEVICE_ID_EMULATION):
        _set_touch_mode(false)

func _reset_steering() -> void:
    if "touch_dirs" in self: get("touch_dirs").clear()
    if "player_velocity" in self:
        var velocity: Vector2 = get("player_velocity")
        velocity.x = 0
        set("player_velocity", velocity)

func _notification(what: int) -> void:
    if what == NOTIFICATION_APPLICATION_FOCUS_OUT or what == NOTIFICATION_WM_WINDOW_FOCUS_OUT or what == NOTIFICATION_PAUSED:
        _reset_steering()

func setup_session_ui() -> void:
    process_mode = Node.PROCESS_MODE_ALWAYS
    _refresh_safe_area()
    get_viewport().size_changed.connect(_refresh_safe_area)
    if OS.has_feature("web"):
        _set_touch_mode(touch_mode or bool(JavaScriptBridge.eval("Boolean(window.__manusSafeInsets && window.__manusSafeInsets.touch)", true)))
        _safe_callback = JavaScriptBridge.create_callback(_refresh_safe_area)
        JavaScriptBridge.get_interface("window").addEventListener("manus-safe-insets-changed", _safe_callback)
    var config := ConfigFile.new()
    if config.load(SETTINGS_PATH) == OK:
        reduced_motion = bool(config.get_value("accessibility", "reduced_motion", false))
    session_ui = load("res://scripts/session_ui.gd").new()
    add_child(session_ui)

func open_overlay(id: String) -> void:
    if overlays.is_empty():
        previous_pause = get_tree().paused
    var focus := get_viewport().gui_get_focus_owner()
    overlay_focus[id] = weakref(focus) if focus != null else null
    overlays[id] = true
    get_tree().paused = true
    AudioDirector.set_paused(true)
    _reset_steering()

func close_overlay(id: String) -> void:
    var restore_focus: WeakRef = overlay_focus.get(id)
    overlay_focus.erase(id)
    overlays.erase(id)
    if overlays.is_empty():
        get_tree().paused = previous_pause
        AudioDirector.set_paused(previous_pause)
    if restore_focus != null:
        var focus = restore_focus.get_ref()
        if is_instance_valid(focus) and focus.is_visible_in_tree(): focus.grab_focus()

func set_reduced_motion(value: bool) -> void:
    reduced_motion = value
    var config := ConfigFile.new()
    config.set_value("accessibility", "reduced_motion", value)
    config.save(SETTINGS_PATH)

func motion_reduced() -> bool:
    return reduced_motion or TuningStore.get_value("reduced_motion") > 0.5

func return_to_title() -> void:
    overlays.clear()
    get_tree().paused = false
    AudioDirector.set_paused(false)
    AudioDirector.clear_run_audio()
    get_tree().change_scene_to_file("res://scenes/title_screen.tscn")

func _exit_tree() -> void:
    if OS.has_feature("web") and _safe_callback != null:
        JavaScriptBridge.get_interface("window").removeEventListener("manus-safe-insets-changed", _safe_callback)
        _safe_callback = null
    if not overlays.is_empty():
        get_tree().paused = previous_pause
        AudioDirector.set_paused(previous_pause)
