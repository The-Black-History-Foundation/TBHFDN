#!/usr/bin/env python3
"""Apply January 2027 factual updates to The Gathering 2027 sponsorship package PDF."""

from __future__ import annotations

from pathlib import Path
from urllib.request import urlretrieve

import pymupdf

SOURCE = Path(__file__).resolve().parents[1] / (
    "public/documents/TBHF_The_Gathering_2027_Sponsorship_Package_Dec2026.pdf"
)
OUTPUT = Path(__file__).resolve().parents[1] / (
    "public/documents/The Gathering 2027 Sponsorship Package.pdf"
)

LUMA_SHORT = "luma.com/iux8af6o"
LUMA_FULL = "https://luma.com/iux8af6o"
DONATE = "www.tbhfdn.org/donate"
BOOKING = "meetings-na2.hubspot.com/mevans"

HONORS_TAGLINE = (
    "The Gathering Inaugural Honors 2027, honoring those who preserve, "
    "illuminate, and make Black history."
)
HONORS_INDEPENDENCE = (
    "Honorees are selected by TBHF on merit and mission, independent of sponsorship."
)
PAGE2_HONORS_FOOTNOTE = f"{HONORS_TAGLINE} {HONORS_INDEPENDENCE}"

LOGO_DEADLINE_OLD = "Monday, December 28, 2026"
LOGO_DEADLINE_NEW = "Sunday, January 3, 2027"
LOGO_DEADLINE_OLD_SPLIT_1 = "Monday, December 28, "
LOGO_DEADLINE_NEW_SPLIT_1 = "Sunday, January 3, "
LOGO_DEADLINE_OLD_SPLIT_2 = "2026 so we can include "
LOGO_DEADLINE_NEW_SPLIT_2 = "2027 so we can include "

FONTS_DIR = Path(__file__).resolve().parent / "fonts"
FONT_URLS = {
    "Lato-Regular": "https://raw.githubusercontent.com/google/fonts/main/ofl/lato/Lato-Regular.ttf",
    "Lato-Bold": "https://raw.githubusercontent.com/google/fonts/main/ofl/lato/Lato-Bold.ttf",
    "Lato-Italic": "https://raw.githubusercontent.com/google/fonts/main/ofl/lato/Lato-Italic.ttf",
}

# Colors from source PDF spans (sRGB integers).
COLOR_BODY = 0x1F2A33
COLOR_MUTED = 0x5B6670
COLOR_COVER_MUTED = 0xAAB7C4
COLOR_COVER_ACCENT = 0x152A3D
COLOR_STEP = 0x1F2A33


def srgb_to_rgb(color: int) -> tuple[float, float, float]:
    return (
        ((color >> 16) & 255) / 255,
        ((color >> 8) & 255) / 255,
        (color & 255) / 255,
    )


class FontCache:
    ALIASES = {
        "Lato-Regular": "TBHF_LatoRegular",
        "Lato-Bold": "TBHF_LatoBold",
        "Lato-Italic": "TBHF_LatoItalic",
    }

    def __init__(self, doc: pymupdf.Document) -> None:
        self.doc = doc
        self._buffers: dict[str, bytes] = {}
        self._font_objs: dict[str, pymupdf.Font] = {}
        self._on_page: set[tuple[int, str]] = set()

    def _buffer(self, needle: str) -> bytes:
        if needle not in self._buffers:
            path = FONTS_DIR / f"{needle}.ttf"
            if not path.is_file():
                FONTS_DIR.mkdir(parents=True, exist_ok=True)
                urlretrieve(FONT_URLS[needle], path)
            self._buffers[needle] = path.read_bytes()
        return self._buffers[needle]

    def font_obj(self, needle: str) -> pymupdf.Font:
        if needle not in self._font_objs:
            self._font_objs[needle] = pymupdf.Font(fontbuffer=self._buffer(needle))
        return self._font_objs[needle]

    def fontname(self, page: pymupdf.Page, needle: str) -> str:
        alias = self.ALIASES[needle]
        key = (page.number, needle)
        if key not in self._on_page:
            page.insert_font(fontname=alias, fontbuffer=self._buffer(needle))
            self._on_page.add(key)
        return alias

    def write_box(
        self,
        page: pymupdf.Page,
        rect: pymupdf.Rect,
        text: str,
        *,
        needle: str,
        fontsize: float,
        color: int,
    ) -> None:
        """Fill a region using wrapped lines (avoids insert_textbox font issues)."""
        alias = self.fontname(page, needle)
        rgb = srgb_to_rgb(color)
        max_width = rect.width
        words = text.replace("\n", " \n ").split()
        lines: list[str] = []
        current: list[str] = []
        for word in words:
            if word == "\n":
                if current:
                    lines.append(" ".join(current))
                    current = []
                continue
            trial = " ".join([*current, word]) if current else word
            if self.font_obj(needle).text_length(trial, fontsize=fontsize) <= max_width:
                current.append(word)
            else:
                if current:
                    lines.append(" ".join(current))
                current = [word]
        if current:
            lines.append(" ".join(current))

        line_height = fontsize * 1.22
        y = rect.y0 + fontsize
        for line in lines:
            if y > rect.y1:
                break
            page.insert_text(
                (rect.x0, y),
                line,
                fontname=alias,
                fontsize=fontsize,
                color=rgb,
            )
            y += line_height

    def write_at(
        self,
        page: pymupdf.Page,
        rect: pymupdf.Rect,
        text: str,
        *,
        needle: str,
        fontsize: float,
        color: int,
    ) -> None:
        baseline = rect.y1 - (fontsize * 0.28)
        page.insert_text(
            (rect.x0, baseline),
            text,
            fontname=self.fontname(page, needle),
            fontsize=fontsize,
            color=srgb_to_rgb(color),
        )


def redact_rect(page: pymupdf.Page, rect: pymupdf.Rect) -> None:
    page.add_redact_annot(rect, fill=False)
    page.apply_redactions()


def redact_search(page: pymupdf.Page, text: str) -> list[pymupdf.Rect]:
    rects = page.search_for(text)
    for rect in rects:
        page.add_redact_annot(rect, fill=False)
    if rects:
        page.apply_redactions()
    return rects


def replace_substring(
    page: pymupdf.Page,
    fonts: FontCache,
    old: str,
    new: str,
    *,
    needle: str,
    fontsize: float,
    color: int,
    y_min: float | None = None,
    y_max: float | None = None,
) -> int:
    rects = page.search_for(old)
    if y_min is not None or y_max is not None:
        rects = [
            rect
            for rect in rects
            if (y_min is None or rect.y0 >= y_min) and (y_max is None or rect.y1 <= y_max)
        ]
    for rect in rects:
        page.add_redact_annot(rect, fill=False)
    if rects:
        page.apply_redactions()
    for rect in rects:
        fonts.write_at(page, rect, new, needle=needle, fontsize=fontsize, color=color)
    return len(rects)


def replace_region(
    page: pymupdf.Page,
    fonts: FontCache,
    rect: pymupdf.Rect,
    text: str,
    *,
    needle: str,
    fontsize: float,
    color: int,
) -> None:
    redact_rect(page, rect)
    fonts.write_box(page, rect, text, needle=needle, fontsize=fontsize, color=color)


def update_logo_deadline_page4(page: pymupdf.Page, fonts: FontCache) -> None:
    replace_region(
        page,
        fonts,
        pymupdf.Rect(57.37, 619, 546, 646),
        "Logo and name recognition depends on receiving artwork by Sunday, January 3, 2027. "
        "Final deliverables are agreed in writing before payment.",
        needle="Lato-Regular",
        fontsize=10.0,
        color=COLOR_MUTED,
    )


def update_logo_deadline_page6(page: pymupdf.Page, fonts: FontCache) -> None:
    replace_substring(
        page,
        fonts,
        LOGO_DEADLINE_OLD_SPLIT_1,
        LOGO_DEADLINE_NEW_SPLIT_1,
        needle="Lato-Regular",
        fontsize=10.0,
        color=COLOR_BODY,
    )
    replace_substring(
        page,
        fonts,
        LOGO_DEADLINE_OLD_SPLIT_2,
        LOGO_DEADLINE_NEW_SPLIT_2,
        needle="Lato-Regular",
        fontsize=10.0,
        color=COLOR_BODY,
    )


def main() -> None:
    doc = pymupdf.open(SOURCE)
    fonts = FontCache(doc)

    # --- Page 1 (cover) ---
    p0 = doc[0]
    replace_substring(
        p0,
        fonts,
        "Prepared December 2026",
        "Prepared January 2026",
        needle="Lato-Regular",
        fontsize=9.0,
        color=COLOR_COVER_MUTED,
    )
    replace_substring(
        p0,
        fonts,
        "8:00 PM PT",
        "8:00-10:00 PM PT",
        needle="Lato-Regular",
        fontsize=10.0,
        color=COLOR_BODY,
    )
    replace_substring(
        p0,
        fonts,
        "Registration opening soon",
        "Free RSVP on Luma (waitlist):",
        needle="Lato-Bold",
        fontsize=10.5,
        color=COLOR_COVER_ACCENT,
    )
    replace_substring(
        p0,
        fonts,
        "michael@tbhfdn.org",
        LUMA_SHORT,
        needle="Lato-Regular",
        fontsize=10.0,
        color=COLOR_BODY,
    )
    replace_substring(
        p0,
        fonts,
        "609.335.8594",
        "Sponsor: michael@tbhfdn.org",
        needle="Lato-Regular",
        fontsize=10.0,
        color=COLOR_BODY,
        y_min=560,
        y_max=590,
    )

    # --- Page 2 ---
    p1 = doc[1]
    replace_substring(
        p1,
        fonts,
        "8:00 PM PT",
        "8:00-10:00 PM PT",
        needle="Lato-Regular",
        fontsize=11.0,
        color=COLOR_BODY,
    )
    replace_substring(
        p1,
        fonts,
        "An independent evening event during CES week, centered on an honors program",
        "Black Tech, AI & Business Mixer: wiki launch, inaugural honors, networking",
        needle="Lato-Regular",
        fontsize=11.0,
        color=COLOR_BODY,
    )
    replace_substring(
        p1,
        fonts,
        "Three to five general honors presented at the event in this inaugural year",
        "Inaugural honors honoring those who preserve, illuminate, and make Black history.",
        needle="Lato-Regular",
        fontsize=11.0,
        color=COLOR_BODY,
    )
    replace_region(
        p1,
        fonts,
        pymupdf.Rect(168.9, 303, 558, 338),
        f"Free RSVP on Luma ({LUMA_SHORT}); at capacity - waitlist. Sponsor: michael@tbhfdn.org, {BOOKING}, or {DONATE} (note tier).",
        needle="Lato-Regular",
        fontsize=11.0,
        color=COLOR_BODY,
    )
    replace_region(
        p1,
        fonts,
        pymupdf.Rect(50.4, 617.5, 558, 648),
        PAGE2_HONORS_FOOTNOTE,
        needle="Lato-Regular",
        fontsize=9.0,
        color=COLOR_MUTED,
    )

    # --- Page 4 (logo deadline bullet — date substring only) ---
    update_logo_deadline_page4(doc[3], fonts)

    # --- Page 6 (one redaction per block — overlapping edits corrupt the content stream) ---
    p5 = doc[5]
    replace_region(
        p5,
        fonts,
        pymupdf.Rect(50.4, 95, 562, 125),
        f"RSVP free on Luma ({LUMA_FULL}); new registrants join the waitlist. Sponsors may pay at {DONATE} (note tier) or email Michael C. Evans.",
        needle="Lato-Regular",
        fontsize=11.5,
        color=COLOR_BODY,
    )
    replace_region(
        p5,
        fonts,
        pymupdf.Rect(184.65, 182, 312, 248),
        f"Sponsor or RSVP:\nmichael@tbhfdn.org\nPay at {DONATE}\n(note your tier).",
        needle="Lato-Regular",
        fontsize=10.0,
        color=COLOR_BODY,
    )
    replace_region(
        p5,
        fonts,
        pymupdf.Rect(439.65, 182, 562, 255),
        "Send your logo and recognition preferences by Sunday, January 3, 2027 so we can include them in event materials.",
        needle="Lato-Regular",
        fontsize=10.0,
        color=COLOR_BODY,
    )
    replace_substring(
        p5,
        fonts,
        "DIRECTOR AND SECRETARY",
        "MEMBER OF THE BOARD OF DIRECTORS AND SECRETARY",
        needle="Lato-Bold",
        fontsize=8.5,
        color=COLOR_COVER_ACCENT,
    )
    replace_region(
        p5,
        fonts,
        pymupdf.Rect(50.4, 549, 562, 573),
        "The Gathering is an independent event held during CES week. Attendance, media coverage and outcomes are not guaranteed.",
        needle="Lato-Regular",
        fontsize=9.0,
        color=COLOR_MUTED,
    )

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc.save(OUTPUT, garbage=4, deflate=True)
    doc.close()
    print(f"Wrote {OUTPUT}")


if __name__ == "__main__":
    main()