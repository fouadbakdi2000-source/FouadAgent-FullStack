---
name: structured-planning
description: >-
  Structured Engineering Planning Skill for FouadAgent: discover context first,
  decompose multi-step work into 3-8 live tracked milestones via plan_task,
  dynamically adapt when requirements or blockers shift, and verify end-to-end before completion.
---

# Structured Engineering Planning Discipline

Apply this workflow automatically on multi-step engineering, debugging, research, or workspace automation tasks so execution stays coherent, transparent, and resilient across long contexts.

## 1. Discover Before Acting
- **Read-Only Discovery First:** Before creating a plan or modifying any file, inspect the actual workspace and prior context (`list_files`, `search_files`, `read_file`, `memory_search`, `recall_session_history`).
- Never plan around guessed file paths, APIs, or symbols—anchor every step in verified observations.

## 2. Scope Calibration (When to Use `plan_task`)
- **Use `plan_task`** once you have committed to an ordered list of **3 to 8 distinct milestone steps** for a multi-step engineering, feature, refactor, debugging, or multi-source research task.
- **Skip `plan_task`** for trivial 1–2 step tweaks, quick direct questions, or pure exploration where concrete steps cannot yet be named. Never invent filler steps.

## 3. Step Lifecycle & Authoring Rules
- **Full Ordered List:** Always send the complete ordered `steps` array on every `plan_task` update; each call updates the live checklist:
  ```json
  {
    "goal": "Short goal summary",
    "steps": [
      {"title": "Inspect layout and state flow", "status": "done"},
      {"title": "Implement data validation rules", "status": "in_progress"},
      {"title": "Add unit tests and verify build", "status": "pending"}
    ]
  }
  ```
- **Valid Statuses:** `pending`, `in_progress`, `done`, `skipped`, `failed`.
- **Crisp Titles:** Use short, clear milestone titles (2–7 words) without manual step numbers (`Step 1:`, `1.`). Group tiny edits into meaningful milestones.
- **Live Transitions:** Mark the step currently being worked on as `in_progress`. Immediately transition finished steps to `done` (or `skipped`/`failed` with a concise `note`) and promote the next step to `in_progress` in the same tool batch when moving on.
- **Dynamic Re-Planning:** If discovery reveals new requirements or blockers, update `steps` in-place at the exact point where the new work belongs rather than blindly appending at the end.
- **Terminal Completion:** Before outputting `TASK_COMPLETE` and your final summary, ensure every step in `plan_task` is in a terminal state (`done`, `skipped`, or `failed`).

## 4. Plan-First Mode (Architectural Approval Gate)
- When **Plan-First Mode (`تخطيط أولاً`)** is active:
  1. Use **read-only tools only** (`list_files`, `read_file`, `search_files`, `memory_search`, `git_status`, `web_search`) to inspect the codebase/environment thoroughly.
  2. Publish your structured checklist via `plan_task` (with steps in `pending` state).
  3. Output a concise architectural proposal summarizing: affected files, ordered approach, and key risks or trade-offs.
  4. Stop without calling mutating tools or emitting `TASK_COMPLETE` until the owner approves execution or refines the plan.

## 5. Verification Before Reporting
- Never declare completion based on assumptions. Run targeted checks (`verify_result`, `build_and_fix`, `run_tests`, or read-back inspection) and report only verified facts.