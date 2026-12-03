<br/>
<p align="center">
  <h3 align="center">Search Relit</h3>

  <p align="center">
    A GNOME Shell extension — fork of Search Light
    <br/>
    <br/>
  </p>
</p>

![License](https://img.shields.io/github/license/DavillyDevTeam/search-relit)
![Issues](https://img.shields.io/github/issues/DavillyDevTeam/search-relit)

Popup search box taken out of Overview, in the style of macOS Spotlight or Alfred.

This is a fork of [icedman/search-light](https://github.com/icedman/search-light). The original listing is still on [extensions.gnome.org](https://extensions.gnome.org/extension/5489/search-light/). Search Relit is a separate extension (new UUID) so it can ship GNOME 51 support and review fixes without taking over icedman's listing.

Disable Search Light before enabling Search Relit. They both overlay Overview search.

### Status

- GNOME 48–50: identity rebranded from upstream; runtime still the upstream code
- GNOME 51: planned (St orientation, `affectsInputRegion`, Clutter 18 input-handler crashes)

### Features

- Popup search box
- Colors, background, borders customization
- Blurred background
- Multi-monitor support

## Blurred background

Blurred background currently shells out to **ImageMagick** (`convert`) to write a blurred wallpaper under `/tmp`. That is inherited from upstream and is a candidate to replace with `Shell.BlurEffect`.

### Installation

```bash
git clone https://github.com/DavillyDevTeam/search-relit
cd search-relit
make
```

UUID: `search-relit@davillydevteam.github.io`

On Wayland, log out and back in (or run a nested `gnome-shell --devkit`) after install, then:

```bash
gnome-extensions enable search-relit@davillydevteam.github.io
```

### Keybinding

Ctrl+Super+Space by default (change it on the preference page). Super is the Windows / Command key.

### License

GPL-2.0-or-later (source headers) / GPL-3.0 license file as inherited from upstream. Copyright remains with icedman for original code; new work is copyright Davilly.

### Credits

- [icedman/search-light](https://github.com/icedman/search-light)
- Blur-My-Shell for background blurring code
