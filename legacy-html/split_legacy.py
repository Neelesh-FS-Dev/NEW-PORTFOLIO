"""Split a one-line Webflow export into short lines so it can be read in pages.

Usage (from the legacy-html folder):
    python3 split_legacy.py home.html

Writes home.split.html next to the input, with a line break after every
top-level block (section, footer, script, style), and prints the line count.
"""
import re
import sys
from pathlib import Path

BREAK_AFTER = re.compile(r"(</section>|</footer>|</script>|</style>|</header>)")


def main() -> None:
    source = Path(sys.argv[1])
    text = source.read_text(encoding="utf-8")
    split = BREAK_AFTER.sub(r"\1\n", text)
    target = source.with_suffix(".split.html")
    target.write_text(split, encoding="utf-8")
    print(f"Wrote {target} ({len(split.splitlines())} lines)")


if __name__ == "__main__":
    main()
