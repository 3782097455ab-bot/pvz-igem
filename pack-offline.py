"""Bundle the built release for direct file:// playback without a server."""
import base64
import json
from pathlib import Path
import sys
from zipfile import ZipFile, ZIP_DEFLATED

site = Path(__file__).resolve().parent / "site"
audio = {
    p.name: "data:audio/mpeg;base64," + base64.b64encode(p.read_bytes()).decode("ascii")
    for p in sorted((site / "assets").glob("*.mp3"))
}
if len(audio) != 7:
    raise SystemExit("Build the game with all seven tracks first.")

# Browsers disallow fetch of adjacent files from a local HTML document.
# Keep local audio in its own script and decode only the active track.
with ZipFile(sys.argv[1], "w", compression=ZIP_DEFLATED) as package:
    for p in sorted(site.rglob("*")):
        if not p.is_file() or p.suffix == ".mp3":
            continue
        name = p.relative_to(site).as_posix()
        if name == "index.html":
            html = p.read_text(encoding="utf8")
            package.writestr(name, html.replace('<script defer src="release.js',
                '<script defer src="offline-music.js"></script><script defer src="release.js'))
        else:
            package.write(p, name)
    package.writestr("offline-music.js", "window.offlineMusic=" + json.dumps(audio) + ";")
