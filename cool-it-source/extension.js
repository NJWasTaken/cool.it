const vscode = require('vscode');
const fs = require('fs');
const path = require('path');

const START = '<!-- coolit-start -->';
const END = '<!-- coolit-end -->';
const BLOCK = new RegExp(`${START}[\\s\\S]*?${END}\\n?`, 'g');

function workbenchHtml() {
  const base = path.join(vscode.env.appRoot, 'out', 'vs', 'code');
  for (const dir of ['electron-browser', 'electron-sandbox']) {
    for (const name of ['workbench.html', 'workbench.esm.html']) {
      const file = path.join(base, dir, 'workbench', name);
      if (fs.existsSync(file)) return file;
    }
  }
  throw new Error('workbench.html not found');
}

function style(extensionPath) {
  const image = fs.readFileSync(path.join(extensionPath, 'backgrounds', 'kaeya.webp')).toString('base64');
  const value = Number(vscode.workspace.getConfiguration('coolit').get('backgroundOpacity'));
  const opacity = Number.isFinite(value) ? Math.min(Math.max(value, 0), 0.5) : 0.12;
  return `<style>.monaco-workbench .part.editor::after{content:"";position:absolute;inset:0;z-index:10;` +
    `pointer-events:none;background:url("data:image/webp;base64,${image}") right bottom/cover no-repeat;opacity:${opacity}}</style>`;
}

async function apply(context, enable) {
  try {
    const file = workbenchHtml();
    const original = fs.readFileSync(file, 'utf8');
    let html = original.replace(BLOCK, '');
    if (enable) {
      if (!html.includes('</head>')) throw new Error('unexpected workbench.html layout');
      const block = `${START}${style(context.extensionPath)}${END}\n`;
      html = html.replace('</head>', () => block + '</head>');
    }
    if (html !== original) fs.writeFileSync(file, html, 'utf8');
    const choice = await vscode.window.showInformationMessage(
      `cool.it background ${enable ? 'enabled' : 'disabled'}. Reload to apply.`, 'Reload');
    if (choice) await vscode.commands.executeCommand('workbench.action.reloadWindow');
  } catch (error) {
    vscode.window.showErrorMessage(`cool.it: ${error.message}. If access was denied, run VS Code as administrator.`);
  }
}

exports.activate = (context) => {
  context.subscriptions.push(
    vscode.commands.registerCommand('coolit.enableBackground', () => apply(context, true)),
    vscode.commands.registerCommand('coolit.disableBackground', () => apply(context, false)));
};
