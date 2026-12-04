#!/usr/bin/env bash
# OCR the remaining unique scanned exam files into content/ocr/.
# Runs sequentially; skips outputs that already exist.
set -u
cd "$(dirname "$0")/.." || exit 1

SRC="../"
OUT="content/ocr"
mkdir -p "$OUT"
PY=".venv/bin/python"

# Wait for any running OCR (e.g. the database sheet) to finish.
while pgrep -f "tools/ocr.py" >/dev/null; do sleep 10; done

run() {
  local in="$1" out="$2"
  if [ -s "$OUT/$out" ]; then
    echo "skip (exists): $out"
    return
  fi
  echo "=== OCR: $in -> $out ==="
  "$PY" tools/ocr.py "$SRC$in" "$OUT/$out" --dpi 180 2>&1 | tail -3
}

run "Data Structure/Exmas/ data.pdf" "ds-exam-data.txt"
run "Data Structure/Exmas/Answer Questions Data structure.pdf" "ds-answers.txt"
run "Data Structure/Exmas/Data Structures Mid-term.pdf" "ds-midterm.txt"
run "Data Structure/Exmas/Data Structures Mid-term-solved.pdf" "ds-midterm-solved.txt"
run "Data Structure/Exmas/ميد تيرم data structure.pdf" "ds-midterm-ar.txt"
run "Microprocessor&Assembly/Exmas/micro.pdf" "mp-micro.txt"
run "Microprocessor&Assembly/شرح وملخصات/Sheet.pdf" "mp-sheet.txt"
run "QA&AC/Exmas/sheet Quality assurance and control_.pdf" "qa-sheet.txt"

echo "ALL OCR DONE"
