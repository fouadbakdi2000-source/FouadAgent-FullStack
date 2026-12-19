extends RefCounted
## Browser/native detection and safe-area data; tests can select a device profile.
var mobile := false
var force_mobile := -1
var safe_insets := Vector4.ZERO # left, top, right, bottom in viewport pixels
var portrait_blocked := false
var css_viewport := Vector2i.ZERO
var app_visible := true

func refresh(view: Vector2) -> void:
    mobile = OS.has_feature("mobile") or OS.has_feature("android") or OS.has_feature("ios")
    if OS.has_feature("web"):
        var raw = JavaScriptBridge.eval("JSON.stringify(window.__manusSafeInsets || {})",true)
        var data = JSON.parse_string(raw) if raw is String else null
        if data is Dictionary:
            mobile = bool(data.get("touch",false))
            css_viewport = Vector2i(maxi(1,int(data.get("cssWidth",view.x))),maxi(1,int(data.get("cssHeight",view.y))))
            var scale := view / Vector2(css_viewport)
            safe_insets = Vector4(float(data.get("left",0))*scale.x,float(data.get("top",0))*scale.y,float(data.get("right",0))*scale.x,float(data.get("bottom",0))*scale.y)
        var visible: Variant = JavaScriptBridge.eval("window.MushiesDevice ? Boolean(window.MushiesDevice.visible) : !document.hidden",true)
        app_visible = _coerce_visible(visible)
    elif OS.has_feature("android") or OS.has_feature("ios"):
        var safe := DisplayServer.get_display_safe_area()
        var screen := Vector2(DisplayServer.screen_get_size())
        var scale := view / screen.max(Vector2.ONE)
        safe_insets = Vector4(safe.position.x*scale.x,safe.position.y*scale.y,maxf(0,screen.x-safe.end.x)*scale.x,maxf(0,screen.y-safe.end.y)*scale.y)
    if force_mobile >= 0: mobile = force_mobile == 1
    portrait_blocked = false

static func _coerce_visible(value: Variant) -> bool:
    return true if value == null else bool(value)

func use_mobile_hud(view: Vector2) -> bool:
    # Portrait previews and desktop-UA tablets need the same full-height playfield.
    # Device detection never restricts orientation or access to local two-player play.
    return mobile or view.x < view.y

func multiplayer_allowed(view: Vector2) -> bool:
    return local_splitscreen_allowed(view)

func local_splitscreen_allowed(view: Vector2) -> bool:
    return view.x > 0 and view.y > 0

static func apply_window_scale(window: Window,logical_size:Vector2i) -> void:
    if logical_size.x <= 0 or logical_size.y <= 0: return
    # Godot's Web canvas uses device pixels; controls and safe insets use CSS pixels.
    # Canvas-item scaling retains sharp Retina rendering and correct input coordinates.
    window.content_scale_aspect = Window.CONTENT_SCALE_ASPECT_IGNORE
    window.content_scale_mode = Window.CONTENT_SCALE_MODE_CANVAS_ITEMS
    window.content_scale_size = logical_size
