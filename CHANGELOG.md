# Changelog

Each version is a git tag (`vX.Y.Z`) and a GitHub release. Pin the one you have reviewed.

## 0.3.4 — 2026-12-02

- New setting `chatContrast` (`low`, `medium`, `high`; `low` is the old look): more blur and a denser veil over the office for a clearer chat.
- With `prefers-reduced-motion` the looping animations stop (legs, lights, cursor, clouds, steam, paper). Walks to the stations stay.
- The context fill is read every ten seconds while no one works, not every second.
- A worker who went home is reported once, not twice.
- The demo is a 0.4 MB WebP instead of a 1.7 MB GIF.
- README: how to update, how to turn the office off (the app cannot restore the backdrop you had before), how type checking works, what the mod stores.
- Tests moved to `test/`; `claude plugin validate` now passes without warnings.

## 0.3.3 — 2026-11-23

- App tools no longer walk to the globe because of "page", "tab" or "url" in their name: browsers go to the globe, then writing words (create, update, save, publish, send, write, edit, delete) win over reading, searching and web words. `notion-create-pages` types at the desk.
- Any MCP tool with "memory" in its name goes to the fridge; one that writes adds a sticky note.
- `Agent`, `SendMessage` and the task-list tools have stations of their own.
- The shell splitter and the memory-save check skip quoted text: `rg "a|b" src` is one command, `grep "=>" memory/notes.md` saves nothing.
- Tests for `world.ts` and a CI workflow (`deno test`, `claude plugin validate`).

## 0.3.2 — 2026-11-23

- The office's description names the models. New demo GIF.

## 0.3.1 — 2026-11-23

- Opus is a sharp IT guy with a short beard.

## 0.3.0 — 2026-11-23

- Each model family has its own look.

## 0.2.1 — 2026-11-23

- Walkers are drawn at the right depth all the way along a walk.

## 0.2.0 — 2026-11-23

- Claude opens the fridge when it reads or saves memory; each save is a sticky note.

## 0.1.0 — 2026-11-22

- First version: a pixel-art office behind the chat.
