extends SceneTree
## Exercise the actual project canvas_items/expand configuration. Never disable
## scaling: that would conceal the portrait design-base regression.
var failures: Array[String] = []
var capture_dir := ""
var test_prefix := "user://production_scaling_%d_" % OS.get_process_id()

func _init() -> void:
    call_deferred("_run")

func check(condition: bool, message: String) -> void:
    if not condition:
        failures.append(message)
        push_error("[PRODUCTION_SCALING_FAIL] " + message)

func capture(name: String) -> void:
    if capture_dir.is_empty() or DisplayServer.get_name() == "headless": return
    await process_frame
    await RenderingServer.frame_post_draw
    check(root.get_texture().get_image().save_png(capture_dir.path_join(name + ".png")) == OK, "Native screenshot saves")

func _run() -> void:
    capture_dir = OS.get_environment("GAME_CAPTURE_DIR")
    if not capture_dir.is_empty(): DirAccess.make_dir_recursive_absolute(capture_dir)
    var i18n := root.get_node("I18n")
    var tuning := root.get_node("TuningStore")
    tuning.preview_enabled = false
    root.get_node("SaveStore").save_path = test_prefix + "profile.json"
    root.get_node("LeaderboardStore").save_path = test_prefix + "standings.json"
    var expected_widths := [390, 474, 1280, 960]
    var physical_sizes := [Vector2i(390, 844), Vector2i(720, 1280), Vector2i(1280, 720), Vector2i(844, 390)]
    check(root.content_scale_mode == Window.CONTENT_SCALE_MODE_CANVAS_ITEMS, "Production canvas_items scaling is retained")
    check(root.content_scale_aspect == Window.CONTENT_SCALE_ASPECT_EXPAND, "Production expand aspect is retained")
    for index in range(physical_sizes.size()):
        var physical: Vector2i = physical_sizes[index]
        root.size = physical
        await process_frame
        await process_frame
        var title: Node = load("res://scenes/title_screen.tscn").instantiate()
        root.add_child(title)
        await process_frame
        await process_frame
        var viewport: Vector2 = root.get_visible_rect().size
        check(int(viewport.x) == expected_widths[index], "Logical width matches the physical orientation at %s: %s" % [physical, viewport])
        check((viewport.x < 850) == (physical.y > physical.x), "Actual title chooses portrait only for portrait windows")
        for locale: String in ["en", "zh-CN"]:
            i18n.set_locale(locale, false)
            title.queue_redraw()
            await process_frame
            await process_frame
            check(title.start_rect.end.x <= viewport.x and title.start_rect.end.y <= viewport.y, "Start action remains within the production viewport")
            for rect: Rect2 in title.skin_rects:
                check(rect.position.x >= 0 and rect.end.x <= viewport.x and rect.end.y <= viewport.y, "Skin card remains within the production viewport")
            await capture("native-title-%dx%d-%s" % [physical.x, physical.y, locale])
        title.free()
        var game: Node = load("res://scenes/game.tscn").instantiate()
        root.add_child(game)
        game.set_physics_process(false)
        game.tutorial.save_path = test_prefix + "tutorial.json"
        game.tutorial.end_run()
        await process_frame
        await process_frame
        check(game.player_pos.x > 0 and game.player_pos.x < viewport.x and game.player_pos.y < viewport.y, "Initial player is visible at %s" % physical)
        for platform: Dictionary in game.platforms:
            var rect: Rect2 = game._platform_rect(platform)
            check(rect.end.x > 0 and rect.position.x < viewport.x, "Authored platform route intersects the narrow viewport")
        var css_scale := minf(float(physical.x) / viewport.x, float(physical.y) / viewport.y)
        for button: Button in game.session_ui.toolbar.get_children():
            check(button.size.y * css_scale >= 44, "Phone toolbar target is at least 44 CSS pixels")
            check(button.get_theme_font_size("font_size") * css_scale >= 12, "Phone toolbar text is legible")
        var canceled := InputEventScreenTouch.new()
        canceled.index = 7
        canceled.pressed = true
        canceled.canceled = true
        game.touch_dirs[7] = 1.0
        game._input(canceled)
        game._unhandled_input(canceled)
        check(not game.touch_dirs.has(7), "Canceled touch never reactivates steering")
        var emulated := InputEventMouseButton.new()
        emulated.device = InputEvent.DEVICE_ID_EMULATION
        emulated.button_index = MOUSE_BUTTON_LEFT
        emulated.pressed = true
        game._unhandled_input(emulated)
        check(not game.touch_dirs.has(-1), "Emulated mouse cannot add duplicate steering")
        game.touch_dirs[1] = -1.0
        game.player_velocity.x = 300
        game._notification(Node.NOTIFICATION_APPLICATION_FOCUS_OUT)
        check(game.touch_dirs.is_empty() and game.player_velocity.x == 0, "Focus loss clears held steering")
        game._set_touch_mode(true)
        check(not game.mobile_text("result.retry").contains("SPACE"), "Touch retry hides keyboard-only copy")
        if index == 2:
            check(game.platforms[0].y == 630.0 and game.start_world_y == 575.0, "Landscape preserves the original gameplay baseline")
        for locale: String in ["en", "zh-CN"]:
            i18n.set_locale(locale, false)
            game.queue_redraw()
            await capture("native-game-%dx%d-%s" % [physical.x, physical.y, locale])
        if index < 2:
            _steer_first_platforms(game)
        # Rotation proportionally remaps horizontal coordinates without restarting.
        var before_position: Vector2 = game.player_pos
        var before_platforms: Array = game.platforms.duplicate(true)
        var before_stars: Array = game.stars.duplicate(true)
        var before_width := viewport.x
        var token: String = game.run_token
        root.size = Vector2i(844, 390) if physical.y > physical.x else Vector2i(390, 844)
        await process_frame
        await process_frame
        var ratio := root.get_visible_rect().size.x / before_width
        check(is_equal_approx(game.player_pos.x, before_position.x * ratio) and game.player_pos.y == before_position.y, "Rotation remaps player X and preserves world height")
        for n in range(before_platforms.size()):
            var old: Dictionary = before_platforms[n]
            var current: Dictionary = game.platforms[n]
            check(is_equal_approx(float(current.base_x) + float(current.w) * 0.5, (float(old.base_x) + float(old.w) * 0.5) * ratio) and current.y == old.y, "Rotation remaps platform centers without rebuilding the route")
        for n in range(before_stars.size()):
            check(is_equal_approx(Vector2(game.stars[n].pos).x, Vector2(before_stars[n].pos).x * ratio), "Rotation remaps star positions")
        check(game.run_token == token and game.touch_dirs.is_empty(), "Rotation preserves the run and clears steering")
        check(root.content_scale_size != Vector2i.ZERO, "Active run adopts the new orientation design")
        game.free()
        await process_frame
        print("[PRODUCTION_SCALING] physical=", physical, " viewport=", viewport, " portrait=", viewport.x < 850)
    for suffix: String in ["profile.json", "standings.json", "tutorial.json"]:
        DirAccess.remove_absolute(ProjectSettings.globalize_path(test_prefix + suffix))
    root.get_node("AudioDirector").queue_free()
    await process_frame
    await create_timer(0.2).timeout
    if failures.is_empty(): print("[PRODUCTION_SCALING_PASS] real canvas_items/expand portrait, landscape, native captures and proportional active-run rotation verified")
    quit(0 if failures.is_empty() else 1)

func _steer_first_platforms(game: Node) -> void:
    # Ordinary analog input and the actual controller/collision method prove
    # that the visible narrow layout also supports consecutive real landings.
    var reached := false
    for tick in range(1500):
        if game.state != game.RunState.PLAYING: break
        if game.last_platform >= 6:
            reached = true
            break
        var target: Dictionary = game.platforms[game.last_platform + 1]
        var vertical_speed := float(game.player_velocity.y)
        var delay := 0.0
        if game.bounce_timer > 0:
            vertical_speed = -820.0
            delay = float(game.bounce_timer)
        var dy: float = float(target.y) - game.PLAYER_BOTTOM - game.player_pos.y
        var discriminant := vertical_speed * vertical_speed + 3560.0 * dy
        var landing_time := maxf(0.0, (-vertical_speed + sqrt(maxf(0.0, discriminant))) / 1780.0 + delay)
        var target_x: float = game._platform_rect(target, game.total_time + landing_time).get_center().x
        var speed := clampf((target_x - float(game.player_pos.x)) * 7.0, -500.0, 500.0)
        Input.action_release("ui_left")
        Input.action_release("ui_right")
        if speed > 0: Input.action_press("ui_right", speed / 500.0)
        elif speed < 0: Input.action_press("ui_left", -speed / 500.0)
        game._physics_process(1.0 / 60.0)
    Input.action_release("ui_left")
    Input.action_release("ui_right")
    if not reached: print("PORTRAIT_ROUTE_DETAIL viewport=", root.get_visible_rect().size, " last_platform=", game.last_platform, " pos=", game.player_pos, " velocity=", game.player_velocity, " state=", game.state, " fail=", game.fail_reason)
    check(reached, "Default gameplay input traverses six platforms in portrait without teleporting")
