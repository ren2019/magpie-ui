# Studio board

This standalone prototype exercises two Taskcafe-style flows with sample data and Magpie UI’s public React package. Card edits live in memory for the current session.

## Run the prototype

Use Node.js 22.12 or later and pnpm 10. From the root of a Magpie UI checkout, build the preview and install it in a copy of this example outside the library workspace.

```sh
pnpm install --frozen-lockfile
pnpm build:library
prototype_dir="$(mktemp -d)"
cp -R examples/taskcafe/. "$prototype_dir/"
pnpm pack --pack-destination "$prototype_dir"
cd "$prototype_dir"
pnpm add ./magpie-ui-react-0.1.0.tgz
pnpm build
pnpm preview
```

1. Open the move menu on **Review onboarding copy**. Move the card from **To do** to **In progress** and check the column counts.
2. Open the card. Add the **Engineering** label, select a new due date, and check **Collect feedback**. Save and confirm the changes in the card summary. Reopen the card to check the saved form values.
3. Turn on **Dark mode** and reopen the editor. Both the board and the editor use the dark palette. Turn dark mode off to return to the light palette.

## What the app supplies

Magpie UI supplies the card, button, badge, move menu, dialog, fields, date picker, checkboxes, theme switch, and theme tokens. The app supplies the Kanban columns and layout, move destinations, task state, draft and save behavior, and screen reader announcements. The move menu supports keyboard navigation. Drag-and-drop and server persistence would be app-level features.

[Magpie UI Quick start](../../docs/quick-start.md) · [Consumer prototype issue](https://github.com/ren2019/magpie-ui/issues/5)
