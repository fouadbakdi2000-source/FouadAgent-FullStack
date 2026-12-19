extends RefCounted
## CSS pixels are converted to the current canvas_items viewport, not device pixels.
signal changed
var _callback: JavaScriptObject
var payload: Dictionary = {}

func refresh() -> void:
	if OS.has_feature("web"):
		var value: Variant = JSON.parse_string(str(JavaScriptBridge.eval("JSON.stringify(window.__manusSafeInsets || {})", true)))
		if value is Dictionary:
			payload = value
	changed.emit()

func css_size() -> Vector2:
	return Vector2(_number("cssWidth"), _number("cssHeight"))

func touch() -> bool:
	return OS.has_feature("mobile") or OS.has_feature("android") or OS.has_feature("ios") or bool(payload.get("touch", false))

func insets(view_size: Vector2) -> Vector4:
	if OS.has_feature("web"):
		var css := css_size()
		if css.x <= 0.0 or css.y <= 0.0:
			return Vector4.ZERO
		return Vector4(_number("left") * view_size.x / css.x, _number("top") * view_size.y / css.y, _number("right") * view_size.x / css.x, _number("bottom") * view_size.y / css.y)
	if OS.has_feature("android") or OS.has_feature("ios"):
		var safe := DisplayServer.get_display_safe_area()
		var screen := Vector2(DisplayServer.screen_get_size())
		if safe.size.x > 0 and safe.size.y > 0 and screen.x > 0.0 and screen.y > 0.0:
			return Vector4(safe.position.x * view_size.x / screen.x, safe.position.y * view_size.y / screen.y, maxf(0.0, screen.x - safe.end.x) * view_size.x / screen.x, maxf(0.0, screen.y - safe.end.y) * view_size.y / screen.y)
	return Vector4.ZERO

func _number(key: String) -> float:
	var value: Variant = payload.get(key, 0.0)
	if not (value is float or value is int):
		return 0.0
	return maxf(0.0, float(value)) if is_finite(float(value)) else 0.0

func start() -> void:
	if OS.has_feature("web") and _callback == null:
		_callback = JavaScriptBridge.create_callback(_on_changed)
		JavaScriptBridge.get_interface("window").addEventListener("manus-safe-insets-changed", _callback)
	refresh()

func stop() -> void:
	if OS.has_feature("web") and _callback != null:
		JavaScriptBridge.get_interface("window").removeEventListener("manus-safe-insets-changed", _callback)
		_callback = null

func _on_changed(_arguments: Array) -> void:
	refresh()
