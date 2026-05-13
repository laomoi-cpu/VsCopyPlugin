const path = require('path');
const vscode = require('vscode');

function activate(context) {
  const disposable = vscode.commands.registerCommand('copyFileLineReference.copy', async () => {
    const editor = vscode.window.activeTextEditor;

    if (!editor) {
      vscode.window.showWarningMessage('No active editor.');
      return;
    }

    const document = editor.document;

    if (document.isUntitled) {
      vscode.window.showWarningMessage('Save the file before copying a line reference.');
      return;
    }

    const filePath = getDisplayPath(document.uri);
    const references = editor.selections.map((selection) => {
      const { startLine, endLine } = getOneBasedLineRange(selection);
      const suffix = startLine === endLine ? `${startLine}` : `${startLine}-${endLine}`;
      return `@${filePath}:${suffix}`;
    });

    const text = references.join('\n');
    await vscode.env.clipboard.writeText(text);
    vscode.window.setStatusBarMessage('Copied file line reference.', 3000);
  });

  context.subscriptions.push(disposable);
}

function getDisplayPath(uri) {
  const workspaceFolder = vscode.workspace.getWorkspaceFolder(uri);
  const absolutePath = uri.fsPath;

  if (!workspaceFolder) {
    return normalizeSlashes(absolutePath);
  }

  const relativePath = path.relative(workspaceFolder.uri.fsPath, absolutePath);
  return normalizeSlashes(relativePath);
}

function normalizeSlashes(filePath) {
  return filePath.replace(/\\/g, '/');
}

function getOneBasedLineRange(selection) {
  const start = selection.start;
  const end = selection.end;
  let endLine = end.line;

  if (!selection.isEmpty && end.character === 0 && end.line > start.line) {
    endLine -= 1;
  }

  return {
    startLine: start.line + 1,
    endLine: endLine + 1
  };
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};
