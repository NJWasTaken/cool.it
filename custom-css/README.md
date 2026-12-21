# Optional Kaeya workspace background

The VS Code colour-theme JSON format cannot set a workbench background image. This optional CSS layer uses the third-party **Custom CSS and JS Loader** extension to display the bundled Kaeya artwork faintly over the editor area.

> **Important:** This is an unsupported VS Code customization. It patches VS Code's installed workbench resources, can trigger the "installation appears to be corrupt" warning, and may need to be re-enabled after VS Code updates. The normal cool.it colour themes work without it. Only use the loader if you accept those trade-offs.

## 1. Install the loader

Install [Custom CSS and JS Loader by be5invis](https://marketplace.visualstudio.com/items?itemName=be5invis.vscode-custom-css).

Make sure it is installed and enabled in the VS Code window where you want the background (including the Extension Development Host if you are testing there).

## 2. Generate the correct image path

VS Code blocks `file://` images inside the workbench, so the script embeds the image as a `data:` URL.

Open a PowerShell terminal at the repository root and run:

```powershell
powershell -ExecutionPolicy Bypass -File .\custom-css\configure-background.ps1
```

This creates `custom-css/kaeya-local-path.css`. It is a machine-local generated file and is intentionally ignored by Git.

If PowerShell blocks the script, the command above bypasses the process-level execution policy only for this invocation; it does not change your permanent policy.

## 3. Add the stylesheet imports

Open **Preferences: Open User Settings (JSON)** in the same VS Code window. Add these entries to your existing settings (preserve other settings and existing imports):

```json
"vscode_custom_css.imports": [
  "file:///ABSOLUTE/PATH/TO/cool.it/custom-css/kaeya-background.css",
  "file:///ABSOLUTE/PATH/TO/cool.it/custom-css/kaeya-local-path.css",
  "file:///ABSOLUTE/PATH/TO/cool.it/custom-css/profiles/midnight.css"
]
```

Replace `file:///ABSOLUTE/PATH/TO/` with the actual absolute file URLs for your clone. Use forward slashes. The generated local-path stylesheet must be imported after `kaeya-background.css` and before the selected profile.

## 4. Enable the loader

1. Open the Command Palette (`Ctrl+Shift+P`).
2. Run **Enable Custom CSS and JS** (the command is contributed by the loader; it is not prefixed with `Developer:`).
3. Approve the restart/patch prompt.
4. Restart VS Code.

The loader may need permission to modify files under the VS Code installation directory. Running VS Code elevated may be required on Windows. The loader can cause VS Code's integrity check to show a corruption warning because the workbench files have been modified; that is a consequence of this unsupported approach, not proof that the theme JSON is broken.

## 5. Choose a darkness profile

Import exactly one profile as the third stylesheet:

| Theme | Profile | Artwork opacity |
| --- | --- | ---: |
| cool.it — Midnight | `profiles/midnight.css` | 10% |
| cool.it — Royal | `profiles/royal.css` | 14% |
| cool.it — Frost | `profiles/frost.css` | 18% |



After changing CSS, run **Reload Custom CSS and JS** if the loader exposes it, or restart VS Code.

## Troubleshooting

- **Loader says active but no image appears:** Confirm `kaeya-local-path.css` exists and is listed in `vscode_custom_css.imports`. Run the PowerShell setup script again if the repository moved.
- **VS Code update resets the customization:** Re-enable the loader after the update. You may need to rerun its enable command.
- **Corruption warning:** Expected with a workbench-patching extension. It indicates modified installation files. To restore the original workbench, use the loader's **Disable Custom CSS and JS** command, then restart. Do not manually delete VS Code installation files.

## Remove the background

Remove the three entries from `vscode_custom_css.imports`, run **Disable Custom CSS and JS**, and restart VS Code. The regular cool.it colour themes do not depend on this customization.
