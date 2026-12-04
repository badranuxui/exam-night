#!/usr/bin/env python3
"""OCR scanned PDFs / images into plain text using RapidOCR (ONNX).

Usage:
  python tools/ocr.py <input.pdf|image> <output.txt> [--dpi 200] [--lang en]

Renders each PDF page with pdftoppm, runs RapidOCR, and writes page-separated
text. Designed for the English exam sheets that the text extractor could not
read. Arabic pages should be read with the vision tool instead.
"""
import argparse
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


def render_pdf(pdf: Path, outdir: Path, dpi: int) -> list[Path]:
    prefix = outdir / "page"
    subprocess.run(
        ["pdftoppm", "-r", str(dpi), "-png", str(pdf), str(prefix)],
        check=True,
    )
    return sorted(outdir.glob("page-*.png"))


def ocr_image(engine, image: Path) -> str:
    result, _ = engine(str(image))
    if not result:
        return ""
    lines = []
    for item in result:
        # RapidOCR returns [box, text, score]
        text = item[1] if len(item) > 1 else ""
        if text:
            lines.append(text)
    return "\n".join(lines)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("input")
    ap.add_argument("output")
    ap.add_argument("--dpi", type=int, default=200)
    args = ap.parse_args()

    src = Path(args.input)
    dst = Path(args.output)
    if not src.exists():
        print(f"missing input: {src}", file=sys.stderr)
        return 1

    from rapidocr_onnxruntime import RapidOCR

    engine = RapidOCR()
    dst.parent.mkdir(parents=True, exist_ok=True)

    tmp = Path(tempfile.mkdtemp(prefix="ocr-"))
    try:
        if src.suffix.lower() == ".pdf":
            pages = render_pdf(src, tmp, args.dpi)
        else:
            pages = [src]

        chunks = []
        for i, page in enumerate(pages, 1):
            text = ocr_image(engine, page)
            chunks.append(f"\n===== PAGE {i} =====\n{text}\n")
            print(f"  page {i}/{len(pages)}: {len(text)} chars", flush=True)

        dst.write_text("".join(chunks), encoding="utf-8")
        print(f"wrote {dst} ({len(pages)} pages)")
        return 0
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    raise SystemExit(main())
