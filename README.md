# Copy File Line Reference

Copy the current file path and selected line range to the clipboard.

Example output:

```text
@Assets/DataRead.cs:19-20
```

## Usage

1. Open a file in VS Code.
2. Select one or more lines, or place the cursor on a line.
3. Press `Ctrl+Alt+K` on Windows/Linux, or `Cmd+Alt+K` on macOS.

You can also run `Copy: Copy File Line Reference` from the Command Palette or the editor context menu.

## Change The Shortcut

Open **Keyboard Shortcuts**, search for `Copy File Line Reference`, and assign any shortcut you prefer.

The extension copies workspace-relative paths when the file is inside an open workspace. If no workspace is open, it copies the absolute file path.
