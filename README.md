# New Year Wish Website

A responsive New Year keepsake for Sinan Ahmed in royal blue, gold, zinc, beige, and wine red. It includes a countdown, an evenly framed photo gallery, video memories, Urdu poetry, a letter, wishes, an interactive cake, and a closing dedication from Aleeza Zakaullah.

## Preview

Open `index.html` in a browser, or run a local server:

```bash
cd /root/new-year-wish
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Personalize

The photo gallery is populated from the filenames listed in `uploadedPhotos` in `script.js`; images use uniform frames and fit without cropping. Videos are displayed in their own section under Memories. Aleeza's uploaded clip is encoded for broad browser playback with light picture cleanup and audio noise reduction/leveling; this can reduce steady background noise but cannot guarantee removal of room echo.

The supplied audio track is in `assets/audio/new-year-song.m4a` and uses the floating music control.
