extends SceneTree
## Retains the historical entry point while testing graceful resize, never termination.
var game: Node
var assertions := 0
var failures: Array[String] = []
func _initialize() -> void: call_deferred("run")
func check(value: bool,message: String) -> void:
    assertions += 1
    if not value: failures.append(message); push_error(message)
func settle() -> void:
    for frame in range(4): await process_frame
func resize_to(size: Vector2i) -> void:
    root.size = size
    game._viewport_changed()
func touch(screen: Control,index: int,at: Vector2,pressed: bool,canceled := false) -> void:
    var event := InputEventScreenTouch.new()
    event.index = index
    event.position = at
    event.pressed = pressed
    event.canceled = canceled
    screen._input(event)
func run() -> void:
    root.size = Vector2i(1440,900)
    game = load("res://scenes/main.tscn").instantiate()
    root.add_child(game)
    await settle()
    game.audio.set_muted(true)
    game.tweaks.enabled = false
    game.device.force_mobile = 0
    check(game.start_stage(0),"Solo starts")
    var run_id: String = game.session.run_id
    game.open_modal("pause")
    var toy = game._spawn(0,Vector2(700,600))
    var position: Vector2 = toy.position
    var tank: Rect2 = game.tank_rect
    var elapsed: float = game.session.elapsed
    game._aim_touch_index = 2
    game.held_axis = 1
    for size in [Vector2i(390,844),Vector2i(844,390),Vector2i(390,500),Vector2i(1440,900)]:
        resize_to(size)
        await settle()
        check(game.session.run_id == run_id and game.session.outcome.is_empty(),"Resize preserves run identity without a loss")
        check(game.routes.modal() == "pause" and game.routes.route == "gameplay" and toy.freeze,"Resize preserves pause and frozen physics")
        check(toy.position == position and game.tank_rect == tank and game.session.elapsed == elapsed,"Resize preserves absolute physical coordinates, chamber and clock")
        check(game._aim_touch_index == -1 and is_zero_approx(game.held_axis),"Resize clears held controls")
    game.restart_game()
    check(game.session.run_id != run_id and game.routes.modal().is_empty(),"Pause restart starts a new unpaused run")
    check(game._projection_run_id == game.session.run_id,"Pause restart immediately claims its initial projection")
    game.open_modal("pause")
    toy = game._spawn(0,Vector2(700,600))
    position = toy.position
    tank = game.tank_rect
    run_id = game.session.run_id
    elapsed = game.session.elapsed
    for size in [Vector2i(390,844),Vector2i(844,390),Vector2i(1440,900)]:
        resize_to(size)
        await settle()
        check(toy.position == position and game.tank_rect == tank,"Pause restart resize preserves plushies and tank")
        check(game.session.run_id == run_id and game.session.outcome.is_empty() and game.session.elapsed == elapsed,"Pause restart resize preserves run outcome and clock")
    game.close_modal()
    resize_to(Vector2i(1280,800))
    check(not game.is_frozen() and game.session.outcome.is_empty(),"Unpaused solo survives resize")
    var at: Vector2 = (root.canvas_transform * game.tank_rect).get_center()
    var solo_touch := InputEventScreenTouch.new()
    solo_touch.position = at
    solo_touch.index = 5
    solo_touch.pressed = true
    game._unhandled_input(solo_touch)
    solo_touch.pressed = false
    solo_touch.canceled = true
    game._unhandled_input(solo_touch)
    check(game._aim_touch_index == -1 and game.claw_state == game.ClawState.HOLDING,"Solo canceled touch never requests a drop")
    game._aim_touch_index = 5
    game.held_axis = 1
    game._notification(Node.NOTIFICATION_WM_WINDOW_FOCUS_OUT)
    check(game._aim_touch_index == -1 and game.held_axis == 0 and game.routes.modal() == "pause","Window focus loss clears solo controls and pauses")
    game.device.app_visible = true
    game.return_title()
    game.device.force_mobile = 1
    resize_to(Vector2i(390,844))
    check(game._hud.controls.has("ui.multiplayer"),"Phone portrait exposes 2P entry")
    game.open_multiplayer()
    await settle()
    var screen: Control = game._multiplayer_screen
    screen._start_local()
    var match_node: Node = screen.local_match
    resize_to(Vector2i(844,390))
    check(screen.local_match == match_node and match_node.state.status == "countdown","Resize preserves local countdown")
    match_node._physics_process(4)
    await settle()
    check(screen.phase == "playing" and screen._can_play(),"Touch duel starts in landscape")
    for size in [Vector2i(844,390),Vector2i(390,844)]:
        resize_to(size)
        await settle()
        check(screen.local_match == match_node and screen._can_play(),"Both orientations retain the same playable duel")
        var left: Vector2 = screen.local_board.get_global_rect().get_center()
        var right: Vector2 = screen.opponent_board.get_global_rect().get_center()
        var a: Node = match_node.boards[0]
        var b: Node = match_node.boards[1]
        var drops_a: int = a.drop_count
        var drops_b: int = b.drop_count
        touch(screen,3,left,true)
        touch(screen,8,right,true)
        check(screen._fingers.size() == 2,"Two distinct fingers own independent boards")
        var drag := InputEventScreenDrag.new()
        drag.index = 3
        drag.position = left+Vector2(22,0)
        screen._input(drag)
        check(screen.aim_x > screen.opponent_aim_x,"Player one can aim without moving player two")
        touch(screen,3,left,false)
        touch(screen,8,right,false)
        a._advance_claw(1)
        b._advance_claw(1)
        check(a.drop_count == drops_a+1 and b.drop_count == drops_b+1,"Both fingers release one plushie independently")
        a._advance_claw(1)
        b._advance_claw(1)
        drops_a = a.drop_count
        touch(screen,3,left,true)
        touch(screen,3,left,false,true)
        touch(screen,3,left,false)
        a._advance_claw(1)
        check(a.drop_count == drops_a and screen._fingers.is_empty(),"Canceled finger never drops on a later release")
        touch(screen,3,left,true)
        touch(screen,8,right,true)
        screen.set_app_visible(false)
        check(screen._fingers.is_empty() and not screen._can_play(),"Focus loss clears both fingers and blocks play input")
        screen.set_app_visible(true)
        touch(screen,3,left,true)
        screen._show_modal("audio")
        check(screen._fingers.is_empty(),"Opening a modal clears held fingers")
        resize_to(size+Vector2i(0,-20))
        check(screen.modal_kind == "audio" and match_node.state.status == "playing","Resize preserves duel modal and round")
        screen.modal_kind = ""
        screen._build_overlay()
        await settle()
    match_node._finish(1,"time")
    check(screen._fingers.is_empty(),"Round end clears touch ownership")
    check(game.device._coerce_visible(1) and not game.device._coerce_visible(0),"Web int visibility values coerce without Variant != bool errors")
    check(game.device._coerce_visible(true) and not game.device._coerce_visible(false) and game.device._coerce_visible(null),"Bool and null visibility values coerce safely")
    screen._leave()
    await settle()
    game.queue_free()
    screen = null
    match_node = null
    toy = null
    game = null
    await settle()
    await create_timer(0.25).timeout
    print("GRACEFUL_RESIZE assertions=%d failures=%d" % [assertions,failures.size()])
    if failures.is_empty(): print("PASS: graceful solo/duel reflow, pause/physics preservation and independent canceled-safe multi-touch")
    quit(0 if failures.is_empty() else 1)
