extends RefCounted
## Read only on resize or the screen's half-second poll, never every frame.
static func read(view: Vector2) -> Dictionary:
	var css := view
	var safe := Vector4.ZERO
	var touch := OS.has_feature("mobile") or OS.has_feature("android") or OS.has_feature("ios")
	if OS.has_feature("web"):
		var payload: Variant = JSON.parse_string(str(JavaScriptBridge.eval("JSON.stringify(window.__manusSafeInsets || {})", true)))
		if payload is Dictionary:
			css = Vector2(_number(payload, "cssWidth"), _number(payload, "cssHeight"))
			if css.x <= 0.0 or css.y <= 0.0: css = view
			safe = Vector4(_number(payload, "left"), _number(payload, "top"), _number(payload, "right"), _number(payload, "bottom"))
			touch = touch or payload.get("touch", false) == true
	elif touch:
		var area := DisplayServer.get_display_safe_area()
		var display := Vector2(DisplayServer.screen_get_size())
		if area.size.x > 0 and area.size.y > 0 and display.x > 0 and display.y > 0:
			var ratio := view / display
			safe = Vector4(area.position.x * ratio.x, area.position.y * ratio.y, maxf(0, display.x - area.end.x) * ratio.x, maxf(0, display.y - area.end.y) * ratio.y)
	# Clamp malformed browser values before they can collapse a Control tree.
	safe.x = minf(safe.x, css.x * 0.25)
	safe.z = minf(safe.z, css.x * 0.25)
	safe.y = minf(safe.y, css.y * 0.25)
	safe.w = minf(safe.w, css.y * 0.25)
	return {"css": css, "safe": safe, "touch": touch}

static func _number(payload: Dictionary, key: String) -> float:
	var value: Variant = payload.get(key, 0.0)
	return maxf(0.0, float(value)) if (value is int or value is float) and is_finite(float(value)) else 0.0
