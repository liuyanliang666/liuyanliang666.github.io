"""Generate the link-preview (Open Graph) image for the home page.

Renders a 1200x630 card in the site's palette, with the name set in Newsreader
and the avatar on the right, using headless Chrome:

    pip install playwright      # once; it drives the installed Google Chrome
    python3 scripts/make-og-image.py

Re-run after changing the name, tagline or avatar. Newsreader is loaded from
Google Fonts, so this needs a network connection.

Sites like WeChat, X and Slack cache preview images by URL. If an old card
keeps showing after a change, save under a new file name and point home.image
in src/resources/content.tsx at it.
"""

import base64
import pathlib

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
AVATAR = ROOT / "public/images/avatar.jpg"
OUTPUT = ROOT / "public/images/og/site.jpg"

NAME = "Yanliang Liu"
TAGLINE = ["Computer Science Undergraduate", "East China Normal University"]
FOCUS = "Embodied intelligence · Reinforcement learning"
ADDRESS = "liuyanliang666.github.io"

# Light-theme colors from src/resources/theme.css.
BG = "#faf9f7"
HEADING = "#2b2819"
SECONDARY = "#756e61"
ACCENT = "#c2714f"
ACCENT_TEXT = "#ad5b3a"

avatar = base64.b64encode(AVATAR.read_bytes()).decode()
tagline = "".join(f"<span>{line}</span>" for line in TAGLINE)

HTML = f"""<!doctype html>
<html>
<head>
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,600&display=block">
<style>
  * {{ box-sizing: border-box; margin: 0; }}
  body {{ width: 1200px; height: 630px; background: {BG}; }}
  .card {{
    position: relative;
    width: 1200px;
    height: 630px;
    display: flex;
    align-items: center;
    gap: 72px;
    padding: 0 104px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Helvetica Neue", Arial, sans-serif;
  }}
  .text {{ flex: 1; min-width: 0; }}
  .rule {{ width: 64px; height: 5px; border-radius: 3px; background: {ACCENT}; }}
  h1 {{
    margin-top: 30px;
    font-family: "Newsreader", Georgia, serif;
    font-size: 96px;
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.05;
    color: {HEADING};
  }}
  .tagline {{ margin-top: 24px; font-size: 30px; line-height: 1.45; color: {SECONDARY}; }}
  .tagline span {{ display: block; }}
  .focus {{ margin-top: 26px; font-size: 26px; font-weight: 500; color: {ACCENT_TEXT}; }}
  .address {{ position: absolute; left: 104px; bottom: 56px; font-size: 22px; color: {SECONDARY}; }}
  .avatar {{
    width: 300px;
    height: 300px;
    flex-shrink: 0;
    border-radius: 50%;
    object-fit: cover;
    box-shadow: 0 0 0 9px #ffffff, 0 18px 48px rgba(194, 113, 79, 0.22);
  }}
</style>
</head>
<body>
  <div class="card">
    <div class="text">
      <div class="rule"></div>
      <h1>{NAME}</h1>
      <p class="tagline">{tagline}</p>
      <p class="focus">{FOCUS}</p>
    </div>
    <img class="avatar" src="data:image/jpeg;base64,{avatar}" alt="">
    <p class="address">{ADDRESS}</p>
  </div>
</body>
</html>
"""

with sync_playwright() as p:
    try:
        browser = p.chromium.launch(channel="chrome")
    except Exception:
        browser = p.chromium.launch()  # Playwright's own Chromium, if installed
    page = browser.new_page(viewport={"width": 1200, "height": 630})
    page.set_content(HTML, wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    if not page.evaluate("document.fonts.check('600 96px Newsreader')"):
        raise SystemExit("Newsreader did not load (offline?); not writing a card set in a fallback font.")
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    page.screenshot(path=str(OUTPUT), type="jpeg", quality=90, clip={"x": 0, "y": 0, "width": 1200, "height": 630})
    browser.close()

print(f"wrote {OUTPUT.relative_to(ROOT)}")
