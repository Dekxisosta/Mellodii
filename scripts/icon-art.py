# Builds the mellodii app icon: the original notepad + lightbulb + pencil mark, redrawn in a chunky,
# two-tone "Duolingo" style (solid shapes, darker underside layer on each piece, rounded everything).
# Writes icon.svg (rounded 3D tile), maskable.svg (full-bleed, art scaled into the safe zone) and
# full.svg (full-bleed square for iOS, which rounds the corners itself).
import sys
out = sys.argv[1]

Y, Y2, YH = "#ffc800", "#e0a200", "#ffe066"      # bulb + pencil yellow, its shade, a highlight
W, W2 = "#ffffff", "#c9d0ea"                     # page and its underside
L = "#d5dce6"                                    # text lines, ring holes
M, M2 = "#a9b3c7", "#7c889a"                     # metal (bulb base, pencil band)
RING, RING2 = "#eef1fa", "#b7bfe0"

art = f"""
<!-- notepad, tilted a little like the original -->
<g transform="rotate(-5 230 270)">
 <rect x="86" y="110" width="270" height="318" rx="38" fill="{W2}"/>
 <rect x="86" y="94" width="270" height="318" rx="38" fill="{W}"/>
 <!-- ring holes and spiral rings -->
 <g fill="{L}"><circle cx="138" cy="122" r="10"/><circle cx="190" cy="122" r="10"/><circle cx="242" cy="122" r="10"/><circle cx="294" cy="122" r="10"/></g>
 <g>
  <rect x="127" y="58" width="22" height="70" rx="11" fill="{RING2}"/><rect x="127" y="54" width="22" height="66" rx="11" fill="{RING}"/>
  <rect x="179" y="58" width="22" height="70" rx="11" fill="{RING2}"/><rect x="179" y="54" width="22" height="66" rx="11" fill="{RING}"/>
  <rect x="231" y="58" width="22" height="70" rx="11" fill="{RING2}"/><rect x="231" y="54" width="22" height="66" rx="11" fill="{RING}"/>
  <rect x="283" y="58" width="22" height="70" rx="11" fill="{RING2}"/><rect x="283" y="54" width="22" height="66" rx="11" fill="{RING}"/>
 </g>
 <!-- light rays -->
 <g fill="{Y}">
  <rect x="207" y="150" width="18" height="34" rx="9"/>
  <rect x="148" y="170" width="18" height="34" rx="9" transform="rotate(-40 157 187)"/>
  <rect x="266" y="170" width="18" height="34" rx="9" transform="rotate(40 275 187)"/>
  <rect x="120" y="226" width="18" height="30" rx="9" transform="rotate(-80 129 241)"/>
  <rect x="294" y="226" width="18" height="30" rx="9" transform="rotate(80 303 241)"/>
 </g>
 <!-- lightbulb -->
 <path d="M216 208c-34 0-60 26-60 58 0 22 12 38 26 50 8 7 12 14 12 24h44c0-10 4-17 12-24 14-12 26-28 26-50 0-32-26-58-60-58z" fill="{Y2}" transform="translate(0 6)"/>
 <path d="M216 208c-34 0-60 26-60 58 0 22 12 38 26 50 8 7 12 14 12 24h44c0-10 4-17 12-24 14-12 26-28 26-50 0-32-26-58-60-58z" fill="{Y}"/>
 <ellipse cx="190" cy="246" rx="11" ry="16" fill="{YH}" transform="rotate(25 190 246)"/>
 <path d="M204 330v-30c0-10 6-16 12-16s12 6 12 16v30" fill="none" stroke="{Y2}" stroke-width="7" stroke-linecap="round"/>
 <rect x="192" y="340" width="48" height="30" rx="10" fill="{M2}"/>
 <rect x="192" y="336" width="48" height="28" rx="10" fill="{M}"/>
 <rect x="198" y="348" width="36" height="6" rx="3" fill="{M2}"/>
 <rect x="204" y="366" width="24" height="12" rx="6" fill="{M2}"/>
 <!-- text lines -->
 <rect x="120" y="374" width="54" height="14" rx="7" fill="{L}"/>
</g>
<!-- pencil, leaning across the page -->
<g transform="translate(372 300) rotate(38)">
 <rect x="-26" y="-178" width="64" height="290" rx="14" fill="#2a3290" opacity=".18" transform="translate(8 8)"/>
 <!-- eraser -->
 <rect x="-32" y="-182" width="64" height="48" rx="20" fill="#e0609a"/>
 <rect x="-32" y="-182" width="46" height="48" rx="20" fill="#ff86b0"/>
 <!-- metal band -->
 <rect x="-32" y="-146" width="64" height="30" fill="{M2}"/>
 <rect x="-32" y="-146" width="50" height="30" fill="{M}"/>
 <rect x="-32" y="-134" width="64" height="6" fill="{M2}"/>
 <!-- body -->
 <rect x="-32" y="-118" width="64" height="176" fill="{Y2}"/>
 <rect x="-32" y="-118" width="44" height="176" fill="{Y}"/>
 <rect x="-32" y="-118" width="12" height="176" fill="{YH}"/>
 <!-- sharpened wood and graphite -->
 <path d="M-32 58h64L0 124z" fill="#f2c48f"/>
 <path d="M-32 58h44L0 124z" fill="#ffd9a8"/>
 <path d="M-11 101h22L0 124z" fill="#3c3f58"/>
</g>
"""

def svg(kind, scale):
    t = 256 * (1 - scale)
    if kind == "round":
        # Duolingo-style 3D tile: a darker base peeks out under the top face
        bg = ('<rect width="512" height="512" rx="112" fill="#3640ad"/>'
              '<rect width="512" height="490" rx="112" fill="#4f5bd5"/>'
              '<rect x="28" y="22" width="456" height="200" rx="90" fill="#ffffff" opacity=".05"/>')
    else:
        bg = '<rect width="512" height="512" fill="#4f5bd5"/>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">{bg}'
            f'<g transform="translate({t:.1f} {t:.1f}) scale({scale})">{art}</g></svg>')

open(f"{out}/icon.svg", "w").write(svg("round", .92))
open(f"{out}/maskable.svg", "w").write(svg("square", .74))
open(f"{out}/full.svg", "w").write(svg("square", .86))
print("ok")
