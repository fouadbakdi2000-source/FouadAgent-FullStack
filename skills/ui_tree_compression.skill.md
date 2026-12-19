# UI Tree Compression Skill

## Description
This skill provides a Python script to compress Android UI hierarchy dumps using semantic pruning, reducing token usage and speeding up UI tree reading.

## Usage
```bash
python ui_tree_compressor.py <input.xml> [output.json]
```

- `<input.xml>`: Path to the UI hierarchy XML dump.
- `output.json` (optional): Path to save the compressed JSON representation.

## Features
- Semantic pruning based on meaningful attributes (text, resource-id, content-desc, clickable, etc.).
- Collapses redundant nested views without semantic value.
- Handles edge cases like empty decorative containers and whitespace-only nodes.

## Edge Cases Tested
- Single interactive node (retains).
- Empty decorative container (pruned).
- Deep redundant nesting (pruned where possible).
- All false attributes (pruned).
- Mixed interactive and decorative nodes (preserves interactive).
- Whitespace text only (pruned).

## Limitations
- Requires Python 3.
- Works on Android device dumps via `uiautomator dump` and `cat`.

## Reusable
The script can be invoked directly or integrated into larger automation pipelines.
```