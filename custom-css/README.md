# Optional Kaeya workspace background

The VS Code theme JSON format cannot set a desktop/workbench background image. This optional CSS layer uses the third-party **Custom CSS and JS Loader** extension to display the bundled Kaeya artwork behind translucent workbench surfaces.

> **Important:** This is an unsupported VS Code customization. It modifies VS Code's installed workbench resources, can be reset by VS Code updates, and may require re-enabling after updates. Use it only if you're comfortable with that trade-off. The regular cool.it colour themes work without it.

## 1. Install the loader

Install **Custom CSS and JS Loader** by be5invis:
https://marketplace.visualstudio.com/items?itemName=be5invis.vscode-custom-css

## 2. Choose one profile

Use the shared stylesheet plus exactly one profile:

| Theme | Profile | Image opacity |
| --- | --- | ---: |
| cool.it — Midnight | `profiles/midnight.css` | 20% |
| cool.it — Royal | `profiles/royal.css` | 34% |
| cool.it — Frost | `profiles/frost.css` | 48% |

The profiles intentionally use different surface transparency too, so the background stays atmospheric instead of competing with code.

## 3. Add the stylesheet paths to VS Code settings

Open **Preferences: Open User Settings (JSON)**. Add the following setting, replacing the example path with the absolute path to this cloned repository. Keep any other settings already in the file.

Windows example:

```json
"vscode_custom_css.imports": [
  "file:///C:/Users/YourName/Projects/cool.it/custom-css/kaeya-background.css",
  "file:///C:/Users/YourName/Projects/cool.it/custom-css/profiles/midnight.css"
]
```

Use the matching profile file for Royal or Frost. Paths must be absolute file URLs; use forward slashes.

## 4. Enable the custom CSS

1. Run **Developer: Enable/Disable Custom CSS and JS** from the Command Palette.
2. Approve the prompt if VS Code asks to restart.
3. Restart VS Code.
4. If VS Code reports that it cannot patch its installation, close VS Code and repeat the enable step with the permissions required by your operating system.

The loader may require elevated permissions to modify VS Code's application files. This is expected for this workaround, but only grant permissions if you trust the extension and understand the risk.

## 5. Adjust the opacity

Edit the chosen profile file. The main control is:

```css
--coolit-image-opacity: 0.34;
```

Values range from `0` (hidden) to `1` (fully visible). The two surface controls determine how much of the theme's normal panel/editor colour remains over the image:

- `--coolit-surface-alpha`
- `--coolit-editor-alpha`

Higher percentages make the UI more opaque and the image subtler. Lower percentages reveal more artwork. Reload/restart VS Code after editing.

## Troubleshooting / removal

- If the image does not appear, check that the repository folder has not moved and both file URLs point to the correct files.
- If VS Code updates, the loader may need to be enabled again.
- To remove the customization, delete the `vscode_custom_css.imports` setting and run **Developer: Enable/Disable Custom CSS and JS** again to restore the workbench.
- The standard theme colours remain available even when the custom CSS loader is disabled.
