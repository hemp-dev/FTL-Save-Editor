# FTL Save Editor

Edit a single-player save for **FTL: Faster Than Light** in your web browser. Open a run or profile, make your changes, and download an edited copy. The editor runs as a static web page. Your save and any game artwork you select stay on your device.

[Open the web editor](https://hemp-dev.github.io/FTL-Save-Editor/) · [Download the offline HTML](https://github.com/hemp-dev/FTL-Save-Editor/releases/latest) · [Official FTL website](https://subsetgames.com/ftl.html)

## Edit a save

1. Quit FTL and keep a backup of your original `continue.sav`.
2. Open the web editor. You can also open the release HTML directly in a browser.
3. Choose `continue.sav` and edit the run in **Ship**, **Crew**, or **Equipment**.
4. Use **Review** to inspect your edits and **Download copy** to export them. Replace the game's `continue.sav` with the downloaded file when you are ready to resume the run.

| Platform | Typical save location |
| --- | --- |
| macOS | `~/Library/Application Support/FasterThanLight/continue.sav` |
| Windows | `Documents\My Games\FasterThanLight\continue.sav` |
| Linux | `~/.local/share/FasterThanLight/continue.sav` |

## What you can edit

- **Ship** — hull, reactor, supplies, difficulty, systems, and room conditions. Select a room on the floor plan or use **Room or system** to edit its system level, damage, and ion stacks. At a clear beacon you can also reallocate reactor power for systems that draw it directly. At a clear beacon, compatible systems can be installed or removed. Changing ships opens a refit preview before you apply it.
- **Crew** — names, species, health, and training. At a clear beacon, you can hire crew when there is room aboard.
- **Equipment** — weapons, drones, augmentations, and cargo. Use the searchable slot pickers to replace equipment or move it to cargo when space is available.
- **Review and undo** — inspect changes since opening the file or downloading your last copy, and undo recent edits.

## Edit a profile

Open `ae_prof.sav` for Advanced Edition or `prof.sav` for classic FTL. Both files use the save folder listed above.

- **Unlocks** manages ship layouts. Type B follows the ship's achievements, so toggling it adjusts those achievements. Type C appears for supported Advanced Edition ships.
- **Achievements** edits general and ship achievements, including victory difficulty by layout in Advanced Edition.
- **Records** edits run statistics, crew record amounts, and existing scores.

The editor exports a copy using the standard filename for the loaded profile format. Review changes and use Undo the same way as for runs.

## Game artwork

Choose **Load FTL artwork** and select `ftl.dat`, or both `data.dat` and `resource.dat`, from your own installation. On macOS the files are under `FTL.app/Contents/Resources`. The app can remember the selected artwork in the current browser. The release uses the archive you provide to display ship hulls, crew, equipment, and game icons.

## Compatibility

The editor supports vanilla FTL save formats 2, 7, 8, 9, and 11, including Advanced Edition. For custom ship layouts, available edits depend on which fields the editor can recognize. Vanilla profiles use format 9 (`ae_prof.sav`) or format 4 (`prof.sav`).

## Development

The app lives in `index.html` and runs without a build step. Run the save-format, ship-refit, and artwork archive tests with Node.js 24.

```sh
node --test
```

Report reproducible problems in [GitHub Issues](https://github.com/hemp-dev/FTL-Save-Editor/issues). Include the game version, browser, affected screen, and steps to reproduce.

## Acknowledgments

- [torta/FTL-Save-Editor](https://github.com/torta/FTL-Save-Editor) provided the original in-browser editor from which this project started.
- [Vhati/ftl-profile-editor](https://github.com/Vhati/ftl-profile-editor) was a reference for save formats, room coordinates, and the use of local game artwork.
- [enoy19/ftl-editor](https://github.com/enoy19/ftl-editor) inspired the ship and equipment workflows and documented FTL's visual assets.
- [ftldat](https://crates.io/crates/ftldat) documents the DAT and PKG archive structures used for artwork import.

FTL: Faster Than Light is a game by [Subset Games](https://subsetgames.com/). This is an independent fan project. This release does not declare a new project-wide software license.
