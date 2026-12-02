from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
source = root / "assets" / "duma-logo.jpg"
if not source.exists():
    raise SystemExit(f"Original DUMA logo not found: {source}")
logo = Image.open(source).convert("RGBA")
size = 1024
green = (18, 67, 46, 255)

def contain(image, max_w, max_h):
    ratio = min(max_w / image.width, max_h / image.height)
    return image.resize((max(1, int(image.width * ratio)), max(1, int(image.height * ratio))), Image.Resampling.LANCZOS)

# Standard launcher icon: solid DUMA green background and full, uncropped logo.
icon = Image.new("RGBA", (size, size), green)
mark = contain(logo, 820, 820)
icon.alpha_composite(mark, ((size-mark.width)//2, (size-mark.height)//2))
icon.convert("RGB").save(root / "assets" / "icon.png", quality=95)

# Adaptive foreground remains transparent; Android applies the green background.
foreground = Image.new("RGBA", (size, size), (0, 0, 0, 0))
mark = contain(logo, 720, 720)
foreground.alpha_composite(mark, ((size-mark.width)//2, (size-mark.height)//2))
foreground.save(root / "assets" / "adaptive-icon.png")

# Splash artwork uses the same logo with generous clear space and no crop.
splash = Image.new("RGBA", (size, size), green)
mark = contain(logo, 700, 700)
splash.alpha_composite(mark, ((size-mark.width)//2, (size-mark.height)//2))
splash.save(root / "assets" / "splash-icon.png")
print("Generated contained DUMA launcher, adaptive and splash artwork.")
