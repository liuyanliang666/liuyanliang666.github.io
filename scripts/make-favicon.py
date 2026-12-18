"""Generate the site favicon and Apple touch icon from a cartoon book drawing.

The drawing is the favicon of
https://lance-lot.github.io/adaptive-chunking.github.io/ (static/images/favicon.png).
That repository states no license or original source for it.

The source lives outside public/ so it isn't deployed. Run after replacing
scripts/assets/favicon-book.png to regenerate the icons:

    python3 scripts/make-favicon.py
"""

from PIL import Image

SOURCE = "scripts/assets/favicon-book.png"
PAGE_BG = (250, 249, 247, 255)  # --bg in src/resources/theme.css

image = Image.open(SOURCE).convert("RGBA")

# Trim to the drawing and centre it on a transparent square, so the book is as
# large as the tab allows.
art = image.crop(image.getchannel("A").getbbox())
side = max(art.size)
square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
square.alpha_composite(art, ((side - art.width) // 2, (side - art.height) // 2))

square.resize((256, 256), Image.LANCZOS).save(
    "src/app/favicon.ico",
    sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)],
)

# iOS paints transparent pixels black on the home screen, so the touch icon
# gets the page colour behind it and some room around the book. iOS rounds the
# corners itself.
SIZE, ART = 180, 140
touch = Image.new("RGBA", (SIZE, SIZE), PAGE_BG)
touch.alpha_composite(square.resize((ART, ART), Image.LANCZOS), ((SIZE - ART) // 2, (SIZE - ART) // 2))
touch.convert("RGB").save("src/app/apple-icon.png")

print("wrote src/app/favicon.ico and src/app/apple-icon.png")
