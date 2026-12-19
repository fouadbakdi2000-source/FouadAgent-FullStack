extends RefCounted
## Browser CSS safe areas overlap the keep-aspect canvas only after letterboxing.

signal changed

var _callback: JavaScriptObject


static func read_insets(design_size: Vector2) -> Vector4:
	if not OS.has_feature("web"):
		return Vector4.ZERO
	var payload: Variant = JSON.parse_string(str(JavaScriptBridge.eval("JSON.stringify(window.__manusSafeInsets || {})", true)))
	if not payload is Dictionary or design_size.x <= 0.0 or design_size.y <= 0.0:
		return Vector4.ZERO
	var css_width := _number(payload, "cssWidth")
	var css_height := _number(payload, "cssHeight")
	if css_width <= 0.0 or css_height <= 0.0:
		return Vector4.ZERO
	var canvas_scale := minf(css_width / design_size.x, css_height / design_size.y)
	var offset := (Vector2(css_width, css_height) - design_size * canvas_scale) * 0.5
	return Vector4(
		maxf(0.0, _number(payload, "left") - offset.x) / canvas_scale,
		maxf(0.0, _number(payload, "top") - offset.y) / canvas_scale,
		maxf(0.0, _number(payload, "right") - offset.x) / canvas_scale,
		maxf(0.0, _number(payload, "bottom") - offset.y) / canvas_scale
	)


static func _number(payload: Dictionary, key: String) -> float:
	var value: Variant = payload.get(key, 0.0)
	if not (value is float or value is int):
		return 0.0
	return maxf(0.0, float(value)) if is_finite(float(value)) else 0.0


func start() -> void:
	if not OS.has_feature("web") or _callback != null:
		return
	_callback = JavaScriptBridge.create_callback(_on_changed)
	JavaScriptBridge.get_interface("window").addEventListener("manus-safe-insets-changed", _callback)


func stop() -> void:
	if not OS.has_feature("web") or _callback == null:
		return
	JavaScriptBridge.get_interface("window").removeEventListener("manus-safe-insets-changed", _callback)
	_callback = null


func _on_changed(_arguments: Array) -> void:
	changed.emit()
