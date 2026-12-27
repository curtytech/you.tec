import math
import os
import subprocess
import numpy as np
from PIL import Image

OUT_DIR = r"C:\Users\pheli\.gemini\antigravity\scratch\youtec-logo"
os.makedirs(OUT_DIR, exist_ok=True)


def crescent_path(cx, cy, r_mid, w_max, a_start_deg, a_end_deg, steps=120, power=0.78):
    """Generate a smooth symmetric tapered crescent arc path in SVG."""
    a0 = math.radians(a_start_deg)
    a1 = math.radians(a_end_deg)
    outer_pts = []
    inner_pts = []
    for i in range(steps + 1):
        t = i / steps
        a = a0 + (a1 - a0) * t
        w = w_max * (math.sin(math.pi * t) ** power)
        ro = r_mid + w
        ri = r_mid - w
        outer_pts.append((cx + ro * math.cos(a), cy + ro * math.sin(a)))
        inner_pts.append((cx + ri * math.cos(a), cy + ri * math.sin(a)))

    pts = outer_pts + list(reversed(inner_pts))
    d = f"M {pts[0][0]:.2f} {pts[0][1]:.2f} "
    d += " ".join(f"L {x:.2f} {y:.2f}" for x, y in pts[1:])
    d += " Z"
    return d


def arc_path(cx, cy, r, a_start_deg, a_end_deg):
    """Generate a simple SVG circular arc path."""
    a0 = math.radians(a_start_deg)
    a1 = math.radians(a_end_deg)
    x0, y0 = cx + r * math.cos(a0), cy + r * math.sin(a0)
    x1, y1 = cx + r * math.cos(a1), cy + r * math.sin(a1)
    span = abs(a_end_deg - a_start_deg)
    large = 1 if span > 180 else 0
    sweep = 1 if a_end_deg > a_start_deg else 0
    return f"M {x0:.2f} {y0:.2f} A {r:.2f} {r:.2f} 0 {large} {sweep} {x1:.2f} {y1:.2f}"


def build_logo_svg():
    cx, cy = 500, 500

    # Symmetric 180-degree rotational orbital crescents (scaled cleanly to fill 1000x1000 with ~7% margin)
    # Pair 1: Bold primary inner crescents
    c1_top = crescent_path(cx, cy, r_mid=324, w_max=18, a_start_deg=-152, a_end_deg=-16, steps=120, power=0.78)
    c1_bot = crescent_path(cx, cy, r_mid=324, w_max=18, a_start_deg=28, a_end_deg=164, steps=120, power=0.78)

    # Pair 2: Sweeping outer accent crescents
    c2_top = crescent_path(cx, cy, r_mid=388, w_max=13, a_start_deg=-116, a_end_deg=20, steps=120, power=0.82)
    c2_bot = crescent_path(cx, cy, r_mid=388, w_max=13, a_start_deg=64, a_end_deg=200, steps=120, power=0.82)

    # Thin crisp orbital rings (higher stroke & opacity for small-size legibility on both light & dark)
    ring_inner_1 = arc_path(cx, cy, 290, -172, -12)
    ring_inner_2 = arc_path(cx, cy, 290, 8, 168)

    ring_mid_1 = arc_path(cx, cy, 358, -142, 4)
    ring_mid_2 = arc_path(cx, cy, 358, 38, 184)

    ring_outer_1 = arc_path(cx, cy, 426, -162, -52)
    ring_outer_2 = arc_path(cx, cy, 426, 18, 128)

    # Symmetric orbital spheres on exact 180-degree opposite axes
    # Primary spheres on mid orbit (top-right -40 deg, bottom-left +140 deg)
    r_orbit_main = 358
    p_tr_x = cx + r_orbit_main * math.cos(math.radians(-40))
    p_tr_y = cy + r_orbit_main * math.sin(math.radians(-40))
    p_bl_x = cx + r_orbit_main * math.cos(math.radians(140))
    p_bl_y = cy + r_orbit_main * math.sin(math.radians(140))

    # Secondary symmetric satellite nodes on outer orbit (-148 deg and +32 deg)
    r_orbit_sat = 426
    s_tl_x = cx + r_orbit_sat * math.cos(math.radians(-148))
    s_tl_y = cy + r_orbit_sat * math.sin(math.radians(-148))
    s_br_x = cx + r_orbit_sat * math.cos(math.radians(32))
    s_br_y = cy + r_orbit_sat * math.sin(math.radians(32))

    # Tip accent dots
    r_orbit_dot = 388
    d1_x = cx + r_orbit_dot * math.cos(math.radians(-116))
    d1_y = cy + r_orbit_dot * math.sin(math.radians(-116))
    d2_x = cx + r_orbit_dot * math.cos(math.radians(64))
    d2_y = cy + r_orbit_dot * math.sin(math.radians(64))

    # Centered Wordmark Geometry:
    # Total horizontal lockup inside diameter 560 (x in [220..780]):
    # 'You' (approx width 248px at font-size 142) + dot (24px) + 'tec' circle (diameter 184px)
    # Left edge ~264, right edge ~736 -> exact center at x=500!
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">
  <defs>
    <!-- Standard universal blue palette (high contrast on both light #FFF and dark #0F172A/#000) -->
    <linearGradient id="gradPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#388BFF"/>
      <stop offset="100%" stop-color="#1E62E8"/>
    </linearGradient>
    <linearGradient id="gradAccent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#22B8FF"/>
      <stop offset="100%" stop-color="#2979FF"/>
    </linearGradient>
    <linearGradient id="gradSphere" x1="20%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#4298FF"/>
      <stop offset="100%" stop-color="#1A5CE0"/>
    </linearGradient>
    <linearGradient id="gradTecBadge" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#3388FF"/>
      <stop offset="100%" stop-color="#1B5CE0"/>
    </linearGradient>
  </defs>

  <!-- Thin symmetric orbital rings -->
  <g fill="none" stroke-linecap="round">
    <path d="{ring_inner_1}" stroke="#2979FF" stroke-width="6.5" opacity="0.92"/>
    <path d="{ring_inner_2}" stroke="#2979FF" stroke-width="6.5" opacity="0.92"/>

    <path d="{ring_mid_1}" stroke="#00A3FF" stroke-width="4.5" opacity="0.85"/>
    <path d="{ring_mid_2}" stroke="#00A3FF" stroke-width="4.5" opacity="0.85"/>

    <path d="{ring_outer_1}" stroke="#2979FF" stroke-width="5" opacity="0.8"/>
    <path d="{ring_outer_2}" stroke="#2979FF" stroke-width="5" opacity="0.8"/>
  </g>

  <!-- Sweeping symmetric crescent arcs -->
  <g>
    <path d="{c1_top}" fill="url(#gradPrimary)"/>
    <path d="{c1_bot}" fill="url(#gradPrimary)"/>
    <path d="{c2_top}" fill="url(#gradAccent)" opacity="0.95"/>
    <path d="{c2_bot}" fill="url(#gradAccent)" opacity="0.95"/>
  </g>

  <!-- Symmetric orbital spheres -->
  <g>
    <circle cx="{p_tr_x:.2f}" cy="{p_tr_y:.2f}" r="40" fill="url(#gradSphere)"/>
    <circle cx="{p_bl_x:.2f}" cy="{p_bl_y:.2f}" r="40" fill="url(#gradSphere)"/>

    <!-- Secondary symmetric satellite nodes -->
    <circle cx="{s_tl_x:.2f}" cy="{s_tl_y:.2f}" r="17" fill="url(#gradAccent)"/>
    <circle cx="{s_br_x:.2f}" cy="{s_br_y:.2f}" r="17" fill="url(#gradAccent)"/>

    <!-- Tip accent dots -->
    <circle cx="{d1_x:.2f}" cy="{d1_y:.2f}" r="7.5" fill="#22B8FF"/>
    <circle cx="{d2_x:.2f}" cy="{d2_y:.2f}" r="7.5" fill="#22B8FF"/>
  </g>

  <!-- Centered Wordmark: You . [tec] -->
  <g>
    <!-- 'You' cleanly centered on the left half of the core -->
    <text x="383" y="550"
          font-family="'Segoe UI', 'Bahnschrift', Arial, sans-serif"
          font-size="140"
          font-weight="700"
          letter-spacing="-3"
          text-anchor="middle"
          fill="#2979FF">You</text>

    <!-- Baseline-aligned bright accent dot -->
    <circle cx="522" cy="539" r="12" fill="#00A3FF"/>

    <!-- 'tec' inside balanced solid blue sphere -->
    <circle cx="646" cy="500" r="90" fill="url(#gradTecBadge)"/>
    <circle cx="646" cy="500" r="90" fill="none" stroke="#4298FF" stroke-width="2.5" opacity="0.65"/>
    <text x="646" y="523"
          font-family="'Segoe UI', 'Bahnschrift', Arial, sans-serif"
          font-size="74"
          font-weight="700"
          letter-spacing="-1"
          text-anchor="middle"
          fill="#FFFFFF">tec</text>
  </g>
</svg>'''
    return svg


def render_svg_to_png_via_chrome(svg_path, png_path, size=1024):
    """Render an SVG to a true RGBA transparent PNG using Chrome + white/black difference matting."""
    chrome = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
    if not os.path.exists(chrome):
        chrome = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

    with open(svg_path, "r", encoding="utf-8") as f:
        svg_text = f.read()

    tmp_html_w = os.path.join(OUT_DIR, "_tmp_w.html")
    tmp_html_b = os.path.join(OUT_DIR, "_tmp_b.html")
    tmp_png_w = os.path.join(OUT_DIR, "_tmp_w.png")
    tmp_png_b = os.path.join(OUT_DIR, "_tmp_b.png")
    user_data_dir = os.path.join(OUT_DIR, "_chrome_tmp")

    html_tpl = """<!DOCTYPE html>
<html><head><meta charset="utf-8">
<style>
  html, body {{ margin: 0; padding: 0; width: {size}px; height: {size}px; overflow: hidden; background: {bg}; }}
  svg {{ display: block; width: {size}px; height: {size}px; }}
</style>
</head><body>{svg}</body></html>"""

    with open(tmp_html_w, "w", encoding="utf-8") as f:
        f.write(html_tpl.format(size=size, bg="#FFFFFF", svg=svg_text))
    with open(tmp_html_b, "w", encoding="utf-8") as f:
        f.write(html_tpl.format(size=size, bg="#000000", svg=svg_text))

    for html_file, out_png in [(tmp_html_w, tmp_png_w), (tmp_html_b, tmp_png_b)]:
        url = "file:///" + html_file.replace("\\", "/")
        cmd = [
            chrome,
            "--headless=new",
            "--no-sandbox",
            "--disable-gpu",
            "--hide-scrollbars",
            f"--user-data-dir={user_data_dir}",
            f"--window-size={size},{size}",
            f"--screenshot={out_png}",
            url,
        ]
        subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    iw = np.array(Image.open(tmp_png_w).convert("RGB"), dtype=np.float32) / 255.0
    ib = np.array(Image.open(tmp_png_b).convert("RGB"), dtype=np.float32) / 255.0

    diff = np.clip(iw - ib, 0.0, 1.0)
    alpha = np.clip(1.0 - np.mean(diff, axis=2), 0.0, 1.0)

    rgb = np.zeros_like(ib)
    mask = alpha > 1e-4
    for c in range(3):
        rgb[:, :, c][mask] = np.clip(ib[:, :, c][mask] / alpha[mask], 0.0, 1.0)

    rgba = np.dstack([
        (rgb * 255.0 + 0.5).astype(np.uint8),
        (alpha * 255.0 + 0.5).astype(np.uint8),
    ])
    Image.fromarray(rgba, mode="RGBA").save(png_path)

    for p in (tmp_html_w, tmp_html_b, tmp_png_w, tmp_png_b):
        if os.path.exists(p):
            os.remove(p)


def build_preview_sheet(png_path, preview_path):
    """Create a 4-panel preview sheet: White, Light Gray, Dark Slate, Pure Black."""
    logo = Image.open(png_path).convert("RGBA")
    tile = 560
    pad = 24
    W = tile * 2 + pad * 3
    H = tile * 2 + pad * 3
    sheet = Image.new("RGBA", (W, H), (226, 232, 240, 255))

    panels = [
        ((pad, pad), (255, 255, 255, 255)),                 # Pure White
        ((pad * 2 + tile, pad), (241, 245, 249, 255)),      # Light Gray
        ((pad, pad * 2 + tile), (15, 23, 42, 255)),         # Dark Slate #0F172A
        ((pad * 2 + tile, pad * 2 + tile), (0, 0, 0, 255)), # Pure Black
    ]

    logo_resized = logo.resize((480, 480), Image.Resampling.LANCZOS)
    for (x, y), bg in panels:
        panel = Image.new("RGBA", (tile, tile), bg)
        panel.alpha_composite(logo_resized, ((tile - 480) // 2, (tile - 480) // 2))
        sheet.alpha_composite(panel, (x, y))

    sheet.save(preview_path)


if __name__ == "__main__":
    svg_content = build_logo_svg()
    svg_path = os.path.join(OUT_DIR, "youtec-logo.svg")
    png_path = os.path.join(OUT_DIR, "youtec-logo.png")
    preview_path = os.path.join(OUT_DIR, "youtec-preview-themes.png")

    with open(svg_path, "w", encoding="utf-8") as f:
        f.write(svg_content)

    render_svg_to_png_via_chrome(svg_path, png_path, size=1024)
    build_preview_sheet(png_path, preview_path)
    print("Generated:", svg_path, png_path, preview_path)
