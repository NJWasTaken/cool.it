<p align="center">
  <img src="docs/banner.svg" alt="cool.it — Kaeya Theme for Visual Studio Code" width="100%" />
</p>

<h1 align="center">cool.it</h1>

<p align="center">
  A cool Kaeya-inspired palette for Visual Studio Code.<br />
  Frosty, composed, and clear enough for long sessions.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/theme-cool.it-365b81" alt="cool.it theme" />
  <img src="https://img.shields.io/badge/License-MIT-2c435d?labelColor=365b81" alt="MIT License" />
</p>

---

## Themes

| Name | Mode | Character |
| --- | --- | --- |
| **cool.it — Midnight** | Dark | Deep navy chrome with icy blue accents |
| **cool.it — Royal** | Dark | Elevated blue surfaces with pale silver frost |
| **cool.it — Frost** | Light | Pale blue paper with crisp navy structure |

All three variants use Kaeya's primary palette so switching themes keeps the same visual character.

---

## Features

- Full VS Code UI coverage (editor, sidebar, terminal, widgets, workbench)
- Semantic highlighting enabled
- Comfortable contrast for extended reading
- Git decorations & integrated terminal colors

### Language & syntax support

The cool.it collection is designed for:

- **TypeScript**
- **React / TSX**
- **JavaScript**
- **HTML & CSS / SCSS / LESS**
- **Python**
- **Go**
- **Rust**
- **C / C++**
- **C# / .NET**
- **Java**
- **PHP**
- **Ruby**
- **Dart & Flutter**
- **Swift**
- **SQL**
- **JSON & YAML**
- **Markdown**
- **Git Integrations**
- **Integrated Terminal**
- **VS Code Workbench**

Also includes solid coverage for Kotlin, Shell, Vue/Svelte, GraphQL, TOML/INI and more.

---

## Install

### Marketplace

1. Open Extensions in VS Code (`Ctrl+Shift+X` / `Cmd+Shift+X`)
2. Search for **cool.it — Kaeya Theme**
3. Install, then open the Command Palette
4. Run **Preferences: Color Theme** and choose a cool.it variant

### From source

```bash
git clone https://github.com/NJWasTaken/cool.it.git
cd cool.it
cd cool-it-source
```

Open this folder in VS Code to run the extension in an Extension Development Host, or run `vsce package` here to package the extension.

---


## Optional Kaeya workspace background (repository setup)

The published extension includes a built-in Kaeya background command. For a separate, repository-level CSS-loader setup instead, the repository also includes an optional faint artwork overlay with three opacity presets:

| Theme | Profile | Image opacity |
| --- | --- | ---: |
| Midnight | `custom-css/profiles/midnight.css` | 10% |
| Royal | `custom-css/profiles/royal.css` | 14% |
| Frost | `custom-css/profiles/frost.css` | 18% |

This alternative uses the third-party [Custom CSS and JS Loader](https://marketplace.visualstudio.com/items?itemName=be5invis.vscode-custom-css), because VS Code colour themes cannot set background images. It is an unsupported workaround that patches VS Code's installed workbench files and may need to be re-enabled after updates. It is separate from the published extension's built-in background command; the normal colour themes do not depend on either background option.

**Setup and removal instructions:** [custom-css/README.md](./custom-css/README.md).

## Color notes

| Role | Midnight | Royal | Frost |
| --- | --- | --- | --- |
| Deep navy | `#172938` | `#24384a` | `#f3f5fa` |
| Blue | `#365b81` | `#365b81` | `#365b81` |
| Frost violet | `#7985bf` | `#7985bf` | `#7985bf` |
| Icy silver | `#9cabcb` | `#9cabcb` | `#9cabcb` |
| Pale silver | `#d4c9ca` | `#d4c9ca` | `#d4c9ca` |

---

## License

[MIT](./LICENSE)

---

<p align="center">
  <sub>cool.it · Kaeya-inspired coding ambience</sub>
</p>
