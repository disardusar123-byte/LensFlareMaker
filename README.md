# FlareForge

**Created By President Fx.**

82 built-in flares: 32 under Built-in, and 50 more in the folders Anamorphic, Starbursts, Sunlight, Rings and Bokeh,
and Space and Energy.

A modular optical flare editor that runs in the browser (WebGL2). No build step, no server.

## Turn on the website

1. The repository must be **public** for GitHub Pages on a free account (**Settings → General → Change visibility**).
2. **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`, **Save**.
3. After a minute or two the app is at <https://disardusar123-byte.github.io/LensFlareMaker/>.
   In Chrome, the menu item *Add to Home screen* installs it, and it then also works offline.

## Use it with Alight Motion

FlareForge is a separate app. It does not install as an effect inside Alight Motion.

| Export | Use in Alight Motion |
|---|---|
| Video (MP4) | Add above your footage, set the layer's blending mode to **Screen** |
| PNG, black background | Same, with **Screen** |
| PNG, transparent | Add as an image layer, normal blending |
| PNG sequence (ZIP) | For editors that accept image sequences; unzip first |

Alight Motion cannot edit the flare after export. Keep the `.flare.json` preset if you want to change it later.

## What you can do

- 17 component types. Add as many as you like, then duplicate, rename, reorder, solo, hide, disable or delete each one.
- Drag on the preview to move the light, or to move the selected element.
- ◆ next to a property adds a keyframe. Select a diamond on the timeline to choose linear, ease, hold or custom easing.
- Per-element spin, pulse, flicker, drift and time offset.
- Save your own presets (kept in this browser), and export them as `.json` to back them up.

## Exporting .ofp files (experimental)

**Export → Optical Flares preset (.ofp)** writes the current flare for the Optical Flares plugin. Alight Motion
cannot open `.ofp` files.

- It has been checked by reading the files back into FlareForge. It has **not** been tested in the real plugin.
- It is an approximation. Each element becomes the closest Optical Flares object, so the look will differ.
- Only the frame on screen is saved, without animation. Bloom, color grade, grain, background and light position
  are not part of the file, and image elements and multiply or subtract layers are left out.

## Importing .ofp files

**Import** accepts `.ofp` files, or a `.zip` of them, and keeps them in the preset browser on your device.
The format is undocumented, so this is an approximation: element types, colors, brightness, size, rotation and
position carry over, but the look will differ from the original plugin. Triggers, textures and custom gradients are not read.

The `.ofp` files are **not** part of this repository. Video Copilot presets belong to Video Copilot, so don't upload
them to a public repository.

## Notes

- Preview quality never affects exports.
- Clearing the browser's site data deletes saved presets. Use *Export → All my saved presets* as a backup.
- MP4 encoding needs a browser with WebCodecs (current Chrome). Otherwise the app records in real time or offers a PNG sequence.
- `mp4-muxer.js` is [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) by Vanilagy, MIT license (`mp4-muxer.LICENSE.txt`).
