#!/usr/bin/env python3
"""Apply January 2027 factual updates to The Gathering 2027 sponsorship package PDF."""

from __future__ import annotations

from pathlib import Path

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


def redact_and_write(
    page: pymupdf.Page,
    rect: pymupdf.Rect,
    text: str,
    *,
    fontsize: float,
    fontname: str = "helv",
    color: tuple[float, float, float] = (0, 0, 0),
) -> None:
    page.add_redact_annot(rect, fill=False)
    page.apply_redactions()
    page.insert_textbox(rect, text, fontname=fontname, fontsize=fontsize, color=color)


def replace_exact(
    page: pymupdf.Page,
    old: str,
    new: str,
    *,
    fontsize: float | None = None,
    color: tuple[float, float, float] = (0, 0, 0),
    pad_right: float = 12,
    pad_bottom: float = 6,
) -> int:
    count = 0
    for rect in page.search_for(old):
        fs = fontsize if fontsize is not None else max(7.5, rect.height * 0.72)
        box = pymupdf.Rect(rect.x0 - 1, rect.y0 - 1, rect.x1 + pad_right, rect.y1 + pad_bottom)
        redact_and_write(page, box, new, fontsize=fs, color=color)
        count += 1
    return count


def replace_logo_deadline(doc: pymupdf.Document) -> None:
    for page in doc:
        replace_exact(
            page,
            LOGO_DEADLINE_OLD,
            LOGO_DEADLINE_NEW,
            fontsize=8.5,
            pad_right=40,
        )


def main() -> None:
    doc = pymupdf.open(SOURCE)
    white = (1, 1, 1)
    gray = (0.55, 0.55, 0.55)

    p0 = doc[0]
    replace_exact(p0, "Prepared December 2026", "Prepared January 2026", color=gray, pad_right=40)
    replace_exact(p0, "8:00 PM PT", "8:00-10:00 PM PT", color=white, pad_right=80)
    redact_and_write(
        p0,
        pymupdf.Rect(407.4, 538, 562, 590),
        f"Free RSVP on Luma (waitlist):\n{LUMA_SHORT}\nSponsor: michael@tbhfdn.org\n{BOOKING}",
        fontsize=8.5,
        color=white,
    )

    p1 = doc[1]
    redact_and_write(
        p1,
        pymupdf.Rect(168.9, 168, 420, 186),
        "Wednesday, January 6, 2027  ·  8:00-10:00 PM PT",
        fontsize=9,
    )
    redact_and_write(
        p1,
        pymupdf.Rect(168.9, 221, 558, 244),
        "Black Tech, AI & Business Mixer: wiki launch, inaugural honors, networking",
        fontsize=8.5,
    )
    redact_and_write(
        p1,
        pymupdf.Rect(168.9, 248, 558, 272),
        HONORS_TAGLINE,
        fontsize=8.2,
    )
    redact_and_write(
        p1,
        pymupdf.Rect(168.9, 300, 558, 332),
        f"Free RSVP on Luma ({LUMA_SHORT}); at capacity - waitlist. Sponsor: michael@tbhfdn.org, {BOOKING}, or {DONATE} (note tier).",
        fontsize=8.5,
    )
    redact_and_write(
        p1,
        pymupdf.Rect(50.4, 614, 558, 648),
        PAGE2_HONORS_FOOTNOTE,
        fontsize=8,
        color=(0.25, 0.25, 0.25),
    )

    p5 = doc[5]
    redact_and_write(
        p5,
        pymupdf.Rect(50.4, 88, 545, 128),
        f"RSVP free on Luma ({LUMA_FULL}); new registrants join the waitlist. Sponsors may pay at {DONATE} (note tier) or email Michael C. Evans.",
        fontsize=9,
        color=(0.2, 0.2, 0.2),
    )
    redact_and_write(
        p5,
        pymupdf.Rect(184.65, 196, 308, 258),
        f"Sponsor via michael@tbhfdn.org, {DONATE} (note your tier), or {BOOKING}.",
        fontsize=8,
        color=(0.15, 0.15, 0.15),
    )
    redact_and_write(
        p5,
        pymupdf.Rect(58.65, 373.73, 250, 386.33),
        "MEMBER OF THE BOARD OF DIRECTORS AND SECRETARY",
        fontsize=6.3,
    )
    redact_and_write(
        p5,
        pymupdf.Rect(50.4, 546, 560, 570),
        "The Gathering is an independent event held during CES week. "
        "Attendance, media coverage and outcomes are not guaranteed.",
        fontsize=7,
        color=(0.25, 0.25, 0.25),
    )

    replace_logo_deadline(doc)

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc.save(OUTPUT, garbage=4, deflate=True)
    doc.close()
    print(f"Wrote {OUTPUT}")


if __name__ == "__main__":
    main()