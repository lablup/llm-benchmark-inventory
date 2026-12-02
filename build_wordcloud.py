#!/usr/bin/env python3
"""Draw the README banner: an oval word cloud of nouns from the Korean benchmark descriptions.

Reads the 정의 column of korean_benchmark_inventory.csv, keeps nouns found by the Kiwi
morphological analyzer, and writes assets/wordcloud-ko.png. Run by hand after the table
changes; it needs kiwipiepy and wordcloud, which the site build and CI do not install.

    python3 build_wordcloud.py [--font /path/to/korean-font.otf]
"""
import argparse
import collections
import csv
import random
import unicodedata
from pathlib import Path

import numpy as np
from kiwipiepy import Kiwi
from PIL import Image, ImageDraw
from wordcloud import WordCloud

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "korean_benchmark_inventory.csv"
OUTPUT = ROOT / "assets" / "wordcloud-ko.png"
SIZE = (2172, 543)  # 4:1; the picture is an ellipse on a transparent canvas
BACKGROUND = "#081a2c"
INSET = 46  # keeps words clear of the ellipse edge
FONTS = [
    Path.home() / "Library/Fonts/Pretendard-Bold.otf",
    Path.home() / "Library/Fonts/NotoSansKR-Bold.otf",
    Path("/System/Library/Fonts/AppleSDGothicNeo.ttc"),
    Path("/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"),
]
# Compounds the analyzer would otherwise split into pieces.
COMPOUNDS = ["멀티모달", "지선다", "자격시험", "객관식", "멀티턴", "멀티홉", "함수 호출"]
# Words that describe the table itself, not what a benchmark measures, and name fragments.
STOPWORDS = {
    "벤치마크", "구성", "특징", "방식", "제공", "형식", "포함", "기반", "여부", "가능", "필요",
    "확인", "규모", "대상", "기준", "서브", "지선다", "한국어판", "번역판", "활용", "사용", "경우",
    "HUB", "Lab", "Pro", "AI", "free", "vs",
}
PALETTE = ["#ffffff", "#cfe6ff", "#8cc4ff", "#5aa9f5", "#7fd6e0", "#b9d2f0"]


def nouns(text: str, kiwi: Kiwi) -> list[str]:
    words = []
    for token in kiwi.tokenize(unicodedata.normalize("NFC", text)):
        word = token.form.strip(".,·()[]'\"")
        if token.tag in ("NNG", "NNP") and len(word) >= 2:  # common and proper nouns
            words.append(word)
        elif token.tag == "SL" and len(word) >= 2:  # Latin-script terms such as LLM, judge
            words.append(word)
    return [word for word in words if word not in STOPWORDS]


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--font", type=Path, help="Korean font file (default: first one found)")
    args = parser.parse_args()
    font = args.font or next((path for path in FONTS if path.exists()), None)
    if font is None or not font.exists():
        raise SystemExit("No Korean font found; pass --font. Without one, Hangul renders as empty boxes.")

    kiwi = Kiwi()
    for word in COMPOUNDS:
        kiwi.add_user_word(word, "NNG")
    with SOURCE.open(encoding="utf-8-sig", newline="") as fh:  # the CSV may start with a BOM
        descriptions = [row["정의"] for row in csv.DictReader(fh) if row.get("정의")]
    counts = collections.Counter(word for text in descriptions for word in nouns(text, kiwi))

    rng = random.Random(20261202)
    # wordcloud draws only where the mask is not white, so the words fill a slightly smaller ellipse.
    mask = Image.new("L", SIZE, 255)
    ImageDraw.Draw(mask).ellipse((INSET, INSET, SIZE[0] - INSET, SIZE[1] - INSET), fill=0)
    cloud = WordCloud(
        font_path=str(font), mask=np.array(mask), mode="RGBA", background_color=None,
        max_words=160, min_font_size=12, max_font_size=190, relative_scaling=0.45,
        prefer_horizontal=1.0, margin=5, random_state=20261202,
        color_func=lambda *_, **__: rng.choice(PALETTE),
    ).generate_from_frequencies(counts)
    # Dark ellipse drawn at 4x and scaled down for a smooth edge; everything outside stays transparent.
    big = Image.new("RGBA", (SIZE[0] * 4, SIZE[1] * 4), (0, 0, 0, 0))
    ImageDraw.Draw(big).ellipse((0, 0, big.width - 1, big.height - 1), fill=BACKGROUND)
    banner = big.resize(SIZE, Image.LANCZOS)
    banner.alpha_composite(cloud.to_image())
    banner.save(OUTPUT)
    top = ", ".join(f"{word} {count}" for word, count in counts.most_common(12))
    print(f"Wrote {OUTPUT.relative_to(ROOT)} from {len(descriptions)} descriptions, {len(counts)} nouns. Top: {top}")


if __name__ == "__main__":
    main()
