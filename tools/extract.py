#!/usr/bin/env python3
"""
Extract text from every study file into normalized .txt files and build an inventory.

Usage:
    python tools/extract.py <source-root> [<output-root>]

Outputs:
    <output-root>/raw/<subject>/<relative-path>.txt
    <output-root>/inventory.json
    <output-root>/REPORT.md
"""
from __future__ import annotations

import hashlib
import json
import re
import subprocess
import sys
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

EXCLUDE_DIRS = {"exam-platform", "node_modules", ".git", ".venv", "__pycache__"}
SKIP_EXTS = {".mp4", ".mkv", ".avi", ".mov", ".mp3", ".wav", ".m4a", ".webm"}
TEXT_EXTS = {
    ".txt", ".md", ".pl", ".cpp", ".c", ".h", ".js", ".ts", ".css", ".json",
    ".html", ".htm", ".xml", ".csv", ".sql", ".py", ".java", ".drawio", ".svg",
}


def sha256(path: Path, chunk: int = 1 << 20) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        while True:
            b = f.read(chunk)
            if not b:
                break
            h.update(b)
    return h.hexdigest()


def normalize_text(text: str) -> str:
    if not text:
        return ""
    # NFKC folds Arabic presentation forms (ﻹ -> لإ) and full-width chars.
    text = unicodedata.normalize("NFKC", text)
    text = text.replace("\u200b", "").replace("\ufeff", "").replace("\u00ad", "")
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n[ \t]+", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def extract_pdf(path: Path) -> tuple[str, int, bool]:
    """Return (text, pages, scanned)."""
    try:
        import fitz  # PyMuPDF

        doc = fitz.open(path)
        pages = doc.page_count
        chunks = []
        for i, page in enumerate(doc):
            t = page.get_text("text")
            chunks.append(f"\n\n--- page {i + 1} ---\n\n{t}")
        text = "".join(chunks)
        doc.close()
        text = normalize_text(text)
        return text, pages, len(re.sub(r"\s", "", text)) < 50
    except Exception:
        pass

    # Fallback: poppler
    try:
        info = subprocess.run(
            ["pdfinfo", str(path)], capture_output=True, text=True, timeout=60
        )
        pages = 0
        m = re.search(r"^Pages:\s+(\d+)", info.stdout, re.M)
        if m:
            pages = int(m.group(1))
        out = subprocess.run(
            ["pdftotext", "-layout", str(path), "-"],
            capture_output=True, text=True, timeout=120,
        )
        text = normalize_text(out.stdout)
        return text, pages, len(re.sub(r"\s", "", text)) < 50
    except Exception as e:
        return f"[extraction error: {e}]", 0, True


def extract_docx(path: Path) -> str:
    try:
        import docx

        d = docx.Document(path)
        parts = [p.text for p in d.paragraphs]
        for table in d.tables:
            for row in table.rows:
                cells = [c.text.strip() for c in row.cells]
                if any(cells):
                    parts.append(" | ".join(cells))
        return normalize_text("\n".join(parts))
    except Exception as e:
        return f"[docx extraction error: {e}]"


def extract_pptx(path: Path) -> str:
    try:
        from pptx import Presentation

        prs = Presentation(path)
        parts = []
        for i, slide in enumerate(prs.slides):
            parts.append(f"\n\n--- slide {i + 1} ---\n")
            for shape in slide.shapes:
                if hasattr(shape, "text") and shape.text.strip():
                    parts.append(shape.text)
                if shape.has_table:
                    for row in shape.table.rows:
                        cells = [c.text.strip() for c in row.cells]
                        if any(cells):
                            parts.append(" | ".join(cells))
        return normalize_text("\n".join(parts))
    except Exception as e:
        return f"[pptx extraction error: {e}]"


def extract_html(path: Path) -> str:
    try:
        from bs4 import BeautifulSoup

        raw = path.read_text(encoding="utf-8", errors="ignore")
        soup = BeautifulSoup(raw, "lxml")
        for tag in soup(["script", "style", "noscript"]):
            tag.decompose()
        return normalize_text(soup.get_text("\n"))
    except Exception:
        return normalize_text(path.read_text(encoding="utf-8", errors="ignore"))


def extract_plain(path: Path) -> str:
    try:
        return normalize_text(path.read_text(encoding="utf-8", errors="ignore"))
    except Exception as e:
        return f"[read error: {e}]"


def extract(path: Path) -> tuple[str, int, bool]:
    ext = path.suffix.lower()
    if ext == ".pdf":
        return extract_pdf(path)
    if ext == ".docx":
        return extract_docx(path), 0, False
    if ext == ".pptx":
        return extract_pptx(path), 0, False
    if ext in {".html", ".htm"}:
        return extract_html(path), 0, False
    if ext in TEXT_EXTS:
        return extract_plain(path), 0, False
    return "", 0, True


def safe_rel(path: Path, root: Path) -> Path:
    return path.relative_to(root)


def main() -> None:
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)

    root = Path(sys.argv[1]).resolve()
    out = (
        Path(sys.argv[2]).resolve()
        if len(sys.argv) > 2
        else Path(__file__).resolve().parent.parent / "content"
    )
    raw_dir = out / "raw"
    raw_dir.mkdir(parents=True, exist_ok=True)

    files = []
    for p in root.rglob("*"):
        if not p.is_file():
            continue
        if any(part in EXCLUDE_DIRS for part in p.parts):
            continue
        if p.suffix.lower() in SKIP_EXTS:
            files.append(p)
            continue
        files.append(p)

    inventory = []
    seen_hash: dict[str, str] = {}
    errors = []

    for i, path in enumerate(sorted(files), 1):
        rel = safe_rel(path, root)
        parts = rel.parts
        subject = parts[0] if len(parts) > 1 else "_root"
        category = parts[1] if len(parts) > 2 else ""
        ext = path.suffix.lower()
        size = path.stat().st_size
        digest = sha256(path)

        record = {
            "path": str(rel),
            "subject": subject,
            "category": category,
            "ext": ext,
            "size": size,
            "sha256": digest,
            "duplicate_of": seen_hash.get(digest),
        }
        seen_hash.setdefault(digest, str(rel))

        if ext in SKIP_EXTS:
            record.update({"status": "skipped-media", "chars": 0, "pages": 0, "scanned": False})
            inventory.append(record)
            continue

        try:
            text, pages, scanned = extract(path)
        except Exception as e:  # noqa: BLE001
            text, pages, scanned = "", 0, True
            errors.append({"path": str(rel), "error": str(e)})

        chars = len(re.sub(r"\s", "", text))
        record.update({"chars": chars, "pages": pages, "scanned": scanned})

        if text and chars >= 20:
            txt_rel = rel.with_suffix(rel.suffix + ".txt")
            dest = raw_dir / txt_rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            header = f"SOURCE: {rel}\nSUBJECT: {subject}\nCATEGORY: {category}\n\n"
            dest.write_text(header + text, encoding="utf-8")
            record["status"] = "extracted"
            record["extracted_to"] = str(Path("raw") / txt_rel)
        elif scanned:
            record["status"] = "needs-vision"
        else:
            record["status"] = "empty"

        inventory.append(record)

        if i % 20 == 0:
            print(f"  ... {i}/{len(files)}", flush=True)

    (out / "inventory.json").write_text(
        json.dumps(inventory, ensure_ascii=False, indent=2), encoding="utf-8"
    )

    # ---- report ----
    by_subject: dict[str, list[dict]] = defaultdict(list)
    for r in inventory:
        by_subject[r["subject"]].append(r)

    lines = ["# Content extraction report", ""]
    lines.append(f"- Source: `{root}`")
    lines.append(f"- Files scanned: **{len(inventory)}**")
    lines.append(f"- Text extracted: **{sum(1 for r in inventory if r['status'] == 'extracted')}**")
    lines.append(f"- Needs vision/OCR: **{sum(1 for r in inventory if r['status'] == 'needs-vision')}**")
    lines.append(f"- Media skipped: **{sum(1 for r in inventory if r['status'] == 'skipped-media')}**")
    lines.append(f"- Duplicates: **{sum(1 for r in inventory if r['duplicate_of'])}**")
    lines.append(f"- Errors: **{len(errors)}**")
    lines.append("")
    lines.append("## Per subject")
    lines.append("")
    lines.append("| Subject | Files | Extracted | Vision | Media | Chars |")
    lines.append("|---|---:|---:|---:|---:|---:|")
    for subj in sorted(by_subject):
        rs = by_subject[subj]
        lines.append(
            "| {} | {} | {} | {} | {} | {:,} |".format(
                subj,
                len(rs),
                sum(1 for r in rs if r["status"] == "extracted"),
                sum(1 for r in rs if r["status"] == "needs-vision"),
                sum(1 for r in rs if r["status"] == "skipped-media"),
                sum(r["chars"] for r in rs),
            )
        )
    lines.append("")
    lines.append("## Needs vision/OCR")
    lines.append("")
    for r in inventory:
        if r["status"] == "needs-vision":
            lines.append(f"- `{r['path']}` ({r['pages']} pages)")
    if errors:
        lines.append("")
        lines.append("## Errors")
        lines.append("")
        for e in errors:
            lines.append(f"- `{e['path']}`: {e['error']}")
    (out / "REPORT.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    print("\nDone.")
    print(f"  inventory: {out / 'inventory.json'}")
    print(f"  report:    {out / 'REPORT.md'}")
    print(f"  raw text:  {raw_dir}")
    print(f"  extracted: {sum(1 for r in inventory if r['status'] == 'extracted')}/{len(inventory)}")


if __name__ == "__main__":
    main()
