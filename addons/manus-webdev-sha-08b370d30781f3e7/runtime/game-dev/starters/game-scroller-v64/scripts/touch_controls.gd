extends Control
## Texture-free mobile input. Pointer ownership and action ownership are separate:
## lifting one finger must not release a button still held by another finger.
const BUTTONS := [
	[&"shoot", "FIRE", Vector2(-76, -152), 61.0],
	[&"jump", "JUMP", Vector2(-216, -74), 55.0],
	[&"grapple", "HOOK", Vector2(-222, -214), 49.0],
	[&"grab", "GRAB", Vector2(-351, -148), 47.0],
	[&"use_item", "ITEM", Vector2(-78, -291), 43.0],
	[&"next_item", "NEXT", Vector2(-191, -332), 39.0],
	[&"fury", "FURY", Vector2(-341, -278), 49.0],
]
const STICK_RADIUS := 84.0
var hud: CanvasLayer
var touch_mode := false
var safe_insets := Vector4.ZERO # left, top, right, bottom, in logical pixels
var pointers: Dictionary = {}
var _pressed: Dictionary = {}
var _stick_index := -1
var _stick_origin := Vector2.ZERO
var _stick_vector := Vector2.ZERO
var _play_visible := false
var _focused := true
var _mode_chosen := false
static var saved_mode_chosen := false
static var saved_touch_mode := false
var _environment_t := 0.0
var _last_view := Vector2.ZERO
var _pulse := 0.0
var _css_scale := 1.0

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	if saved_mode_chosen:
		_mode_chosen = true
		touch_mode = saved_touch_mode
	else:
		touch_mode = OS.has_feature("mobile")
	_refresh_environment()
	visibility_changed.connect(func():
		if not is_visible_in_tree():
			release_all())

func _refresh_environment() -> void:
	var view := get_viewport_rect().size
	_last_view = view
	safe_insets = Vector4.ZERO
	if not OS.has_feature("web"):
		return
	# The bridge is page-local data, never executable input from a caller.
	var decoded: Variant = JSON.parse_string(str(JavaScriptBridge.eval("JSON.stringify(window.__manusSafeInsets || {})", true)))
	if not decoded is Dictionary:
		return
	var data: Dictionary = decoded
	if not _mode_chosen and data.get("touch", false) == true:
		touch_mode = true
	var css := Vector2(_number(data, "cssWidth"), _number(data, "cssHeight"))
	if css.x <= 0.0 or css.y <= 0.0 or view.x <= 0.0 or view.y <= 0.0:
		_css_scale = 1.0
		return
	# ViewportPolicy uses KEEP: subtract the CSS letterbox before converting.
	var scale_factor := minf(css.x / view.x, css.y / view.y)
	_css_scale = scale_factor if scale_factor > 0.0 else 1.0
	var offset := (css - view * scale_factor) * 0.5
	safe_insets = Vector4(
		maxf(0.0, _number(data, "left") - offset.x) / scale_factor,
		maxf(0.0, _number(data, "top") - offset.y) / scale_factor,
		maxf(0.0, _number(data, "right") - offset.x) / scale_factor,
		maxf(0.0, _number(data, "bottom") - offset.y) / scale_factor)

func _number(data: Dictionary, key: String) -> float:
	var value: Variant = data.get(key, 0.0)
	if (value is float or value is int) and is_finite(float(value)):
		return maxf(0.0, float(value))
	return 0.0

func _can_play() -> bool:
	var g := GS.game
	return touch_mode and _focused and is_visible_in_tree() and not get_tree().paused and g != null and g.game_state == "play" and g.player != null and g.player.controls and g.player.state not in ["dead", "cutscene"] and not hud.results_visible() and hud._tally_t < 0.0 and not hud._loading

func _can_pause() -> bool:
	var g := GS.game
	return touch_mode and _focused and is_visible_in_tree() and g != null and g.game_state in ["play", "dead_wait"] and not hud.results_visible() and hud._tally_t < 0.0 and not hud._loading

func _process(delta: float) -> void:
	_environment_t -= delta / maxf(Engine.time_scale, 0.05)
	if _environment_t <= 0.0 or _last_view != get_viewport_rect().size:
		_environment_t = 0.25
		var previous := safe_insets
		var old_view := _last_view
		_refresh_environment()
		if previous != safe_insets or old_view != _last_view:
			release_all()
	_play_visible = _can_play()
	if not _play_visible:
		release_all()
	else:
		_sync_actions()
	_pulse += delta / maxf(Engine.time_scale, 0.05)
	queue_redraw()

func _input(event: InputEvent) -> void:
	if (event is InputEventKey and event.pressed) or (event is InputEventJoypadButton and event.pressed) or (event is InputEventJoypadMotion and absf(event.axis_value) > 0.25):
		_mode_chosen = true
		touch_mode = false
		saved_mode_chosen = true
		saved_touch_mode = false
		# Release before handing control back to hardware. Preserve this event's
		# physical press if it shares an action with a previously held finger.
		var held := _pressed.keys()
		release_all()
		for action in held:
			if event.is_action_pressed(action):
				Input.action_press(action, event.get_action_strength(action))
		return
	if event is InputEventScreenTouch:
		_mode_chosen = true
		touch_mode = true
		saved_mode_chosen = true
		saved_touch_mode = true
		if event.pressed and not event.canceled and _focused:
			_refresh_environment()
			if _can_pause() and _pause_rect().has_point(event.position):
				hud.toggle_pause()
				get_viewport().set_input_as_handled()
				return
			if _can_play():
				_begin_pointer(event.index, event.position)
			if pointers.has(event.index):
				get_viewport().set_input_as_handled()
		else:
			var owned := pointers.has(event.index)
			_end_pointer(event.index)
			if owned:
				get_viewport().set_input_as_handled()
	elif event is InputEventScreenDrag and pointers.has(event.index):
		if _can_play():
			_move_pointer(event.index, event.position)
		else:
			release_all()
		get_viewport().set_input_as_handled()
	elif event is InputEventMouseButton and event.device != InputEvent.DEVICE_ID_EMULATION and event.button_index == MOUSE_BUTTON_LEFT and event.pressed and _can_pause() and _pause_rect().has_point(event.position):
		hud.toggle_pause()
		get_viewport().set_input_as_handled()

func _begin_pointer(index: int, pos: Vector2) -> void:
	if pointers.has(index):
		_end_pointer(index)
	for button in BUTTONS:
		var action: StringName = button[0]
		if action == &"fury" and not GS.game.style.can_fury():
			continue
		if pos.distance_to(_button_center(button)) <= _button_radius(button):
			pointers[index] = {"action": action}
			_sync_actions()
			return
	var view := get_viewport_rect().size
	if _stick_index < 0 and pos.x >= safe_insets.x and pos.x <= view.x - safe_insets.z and pos.y >= safe_insets.y and pos.y <= view.y - safe_insets.w and not hud.is_hud_point(pos) and not _action_cluster_rect().has_point(pos):
		_stick_index = index
		# Reveal the floating joystick centered at the exact touch-down position.
		_stick_origin = pos
		pointers[index] = {"action": &"stick"}
		_move_pointer(index, pos)

func _move_pointer(index: int, pos: Vector2) -> void:
	if index == _stick_index:
		_stick_vector = ((pos - _stick_origin) / _stick_radius()).limit_length(1.0)
	else:
		# Dragging off a button releases it; dragging back on restores it.
		var pointer: Dictionary = pointers[index]
		for button in BUTTONS:
			if button[0] == pointer.action:
				pointer["outside"] = pos.distance_to(_button_center(button)) > _button_radius(button) * 1.3
	_sync_actions()

func _end_pointer(index: int) -> void:
	pointers.erase(index)
	if index == _stick_index:
		_stick_index = -1
		_stick_vector = Vector2.ZERO
	_sync_actions()

func _sync_actions() -> void:
	var wanted: Dictionary = {}
	if _can_play():
		for pointer in pointers.values():
			var action: StringName = pointer.action
			if action != &"stick" and not pointer.get("outside", false) and (action != &"fury" or GS.game.style.can_fury()):
				wanted[action] = true
		if _stick_vector.length() >= 0.28:
			var angle := _stick_vector.angle()
			if absf(angle) < 3.0 * PI / 8.0:
				wanted[&"move_right"] = true
			elif absf(angle) > 5.0 * PI / 8.0:
				wanted[&"move_left"] = true
			if angle < -PI / 8.0 and angle > -7.0 * PI / 8.0:
				wanted[&"aim_up"] = true
			elif angle > PI / 6.0 and angle < 5.0 * PI / 6.0 and _stick_vector.y > 0.5:
				wanted[&"aim_down"] = true
	for action in _pressed:
		if not wanted.has(action):
			Input.action_release(action)
	for action in wanted:
		if not _pressed.has(action):
			Input.action_press(action)
	_pressed = wanted

func release_all() -> void:
	for action in _pressed:
		Input.action_release(action)
	_pressed.clear()
	pointers.clear()
	_stick_index = -1
	_stick_vector = Vector2.ZERO

func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_FOCUS_OUT or what == NOTIFICATION_WM_WINDOW_FOCUS_OUT:
		_focused = false
		release_all()
	elif what == NOTIFICATION_APPLICATION_FOCUS_IN or what == NOTIFICATION_WM_WINDOW_FOCUS_IN:
		_focused = true
	elif what == NOTIFICATION_PAUSED:
		release_all()

func _exit_tree() -> void:
	release_all()

func _button_scale() -> float:
	# Keep the smallest right-side button (78 logical px) >= 44 CSS px in landscape and enlarge cleanly in portrait without overlap.
	return clampf(44.0 / maxf(78.0 * _css_scale, 1.0), 1.0, 1.38)

func _pause_scale() -> float:
	return clampf(44.0 / maxf(52.0 * _css_scale, 1.0), 1.0, 2.35)

func pause_reserve() -> float:
	return _pause_rect().size.x + 16.0

func _button_center(button: Array) -> Vector2:
	return get_viewport_rect().size - Vector2(safe_insets.z, safe_insets.w) + button[2] * _button_scale()

func _button_radius(button: Array) -> float:
	return float(button[3]) * _button_scale()

func _stick_radius() -> float:
	return STICK_RADIUS * _button_scale()

func _action_cluster_rect() -> Rect2:
	# Exclude gaps between right-side action buttons and the bottom-right corner so missed taps cannot steal the stick.
	var view := get_viewport_rect().size
	var bs := _button_scale()
	var left := view.x - safe_insets.z - 414.0 * bs
	var top := view.y - safe_insets.w - 388.0 * bs
	return Rect2(left, top, maxf(0.0, view.x - left), maxf(0.0, view.y - top))

func _pause_rect() -> Rect2:
	var s := _pause_scale()
	var size_px := Vector2(56.0, 52.0) * s
	return Rect2(get_viewport_rect().size.x - safe_insets.z - 12.0 - size_px.x, safe_insets.y + 12.0, size_px.x, size_px.y)

func _draw() -> void:
	if not touch_mode or not _focused:
		return
	if _can_pause():
		var pause_rect := _pause_rect()
		var ps := _pause_scale()
		UIKit.panel(self, pause_rect, Color(UIKit.INK, 0.65), Color(UIKit.CREAM, 0.8), 6.0)
		UIKit.centered(self, UIKit.BOLD, pause_rect.get_center().x, pause_rect.get_center().y + 9.0 * ps, "||", roundi(27.0 * ps), UIKit.CREAM, 2)
	if not _play_visible:
		return
	if _stick_index >= 0:
		var origin := _stick_origin
		var sr := _stick_radius()
		var bs := _button_scale()
		draw_circle(origin, sr, Color(UIKit.INK, 0.4))
		draw_arc(origin, sr, 0.0, TAU, 64, Color(UIKit.CREAM, 0.55), 2.0 * bs, true)
		for i in 8:
			var direction := Vector2.from_angle(i * TAU / 8.0)
			draw_line(origin + direction * (62.0 * bs), origin + direction * (73.0 * bs), Color(UIKit.CREAM, 0.5), 3.0 * bs, true)
		var knob := origin + _stick_vector * (51.0 * bs)
		draw_circle(knob, 31.0 * bs, Color(UIKit.CYAN, 0.5))
		draw_arc(knob, 31.0 * bs, 0.0, TAU, 48, Color(UIKit.CYAN, 0.85), 2.0 * bs, true)
	for button in BUTTONS:
		var action: StringName = button[0]
		var fury_button := action == &"fury"
		if fury_button and not GS.game.style.can_fury():
			continue
		var center := _button_center(button)
		var radius := _button_radius(button)
		var bs := _button_scale()
		var down := _pressed.has(action)
		var color := UIKit.YELLOW if fury_button else (UIKit.ORANGE if action == &"shoot" else UIKit.CREAM)
		if fury_button:
			draw_circle(center, radius + 7.0 + sin(_pulse * 7.0) * 3.0, Color(color, 0.16))
		draw_circle(center, radius, Color(UIKit.INK, 0.7 if down else 0.48))
		if down:
			draw_circle(center, radius - 3.0, Color(color, 0.28))
		draw_arc(center, radius, 0.0, TAU, 64, Color(color, 0.95 if down else 0.65), 3.0 if down else 2.0, true)
		var font_px := roundi((24.0 if action in [&"shoot", &"jump"] else 21.0) * bs)
		UIKit.centered(self, UIKit.BOLD, center.x, center.y + font_px * 0.34, str(button[1]), font_px, color, 2)
