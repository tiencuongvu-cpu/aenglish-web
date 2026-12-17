"""Make text sound the way a native speaker reads it before Kokoro speaks it (the page keeps the real spelling).

Kokoro's phonemizer reads some written forms wrongly: IELTS as "eelts", 1985 as "nineteen hundred eighty-five",
the 1990s as "nineteen hundred ninety z", Ms as "M S", and the letter A in a spelled name (M-A-R-T-I-N) as "uh".
native(text) rewrites those forms into words the voice reads correctly. Checked against the phonemes on 17 Dec 2026.
Used by render_course.py (course units and the Academic Listening book).
"""
import re

ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
TENS = "_ _ twenty thirty forty fifty sixty seventy eighty ninety".split()
TENS_PLURAL = {"twenty": "twenties", "thirty": "thirties", "forty": "forties", "fifty": "fifties", "sixty": "sixties",
               "seventy": "seventies", "eighty": "eighties", "ninety": "nineties"}


def two(n):
    """0-99 in words: 7 -> seven, 85 -> eighty-five."""
    if n < 20:
        return ONES[n]
    return TENS[n // 10] + ("" if n % 10 == 0 else "-" + ONES[n % 10])


def year(y):
    """1985 -> nineteen eighty-five, 1905 -> nineteen oh five, 1900 -> nineteen hundred. Years from 2000 stay as numbers
    (the voice reads 2005 as "two thousand and five" and 2024 as "two thousand and twenty-four", both native)."""
    hi, lo = divmod(y, 100)
    if lo == 0:
        return f"{two(hi)} hundred"
    if lo < 10:
        return f"{two(hi)} oh {ONES[lo]}"
    return f"{two(hi)} {two(lo)}"


def decade(m):
    """the 1990s -> the nineteen nineties, the 1900s -> the nineteen hundreds."""
    hi, lo = int(m.group(1)), int(m.group(2))
    if lo == 0:
        return f"{two(hi)} hundreds"
    t = two(lo * 10)
    return f"{two(hi)} {TENS_PLURAL[t]}"


LETTER = r"(?:double [A-Z]|[A-Z])"
SPELLED = re.compile(rf"\b{LETTER}(?:-{LETTER}){{2,}}\b")

RULES = [
    # Acronyms read as one word.
    (re.compile(r"\bIELTS\b"), "eye-elts"),
    # Titles and short forms.
    (re.compile(r"\bMs\.?(?= [A-Z])"), "Miz"),
    (re.compile(r"\ba\.m\."), "A M"),
    (re.compile(r"\bp\.m\."), "P M"),
    (re.compile(r"\be\.g\."), "for example"),
    (re.compile(r"\bi\.e\."), "that is"),
    (re.compile(r"\betc\."), "et cetera"),
    (re.compile(r"\bvs\.?(?= )"), "versus"),
    (re.compile(r"\bCO2\b"), "C O two"),
    # Symbols.
    (re.compile(r"(\d)\s?%"), r"\1 percent"),
    (re.compile(r"£(\d[\d,.]*)"), r"\1 pounds"),
    (re.compile(r"\$(\d[\d,.]*)"), r"\1 dollars"),
    (re.compile(r"€(\d[\d,.]*)"), r"\1 euros"),
    (re.compile(r"(\d)\s?°C\b"), r"\1 degrees Celsius"),
    (re.compile(r"\s&\s"), " and "),
    # IELTS band scores and other whole-number decimals: 5.0 -> five point oh.
    (re.compile(r"\b(\d)\.0\b"), lambda m: f"{ONES[int(m.group(1))]} point oh"),
    # Decades and years before 2000.
    (re.compile(r"\b(1[1-9])(\d)0s\b"), decade),
    (re.compile(r"\b(1[1-9]\d\d)\b(?![,.]\d)"), lambda m: year(int(m.group(1)))),
    # Spelled words: M-A-R-T-I-N -> M, A, R, T, I, N (the letter A is then "ay", with a short pause between letters).
    (SPELLED, lambda m: ", ".join(m.group(0).split("-"))),
    # UK postcodes: BH7 2QN -> B H seven, two Q N.
    (re.compile(r"\b([A-Z]{1,2})(\d{1,2}) (\d)([A-Z]{2})\b"),
     lambda m: f"{' '.join(m.group(1))} {ONES[int(m.group(2))] if int(m.group(2)) < 20 else m.group(2)}, {ONES[int(m.group(3))]} {' '.join(m.group(4))}"),
]


def native(text):
    for pat, rep in RULES:
        text = pat.sub(rep, text)
    return text


if __name__ == "__main__":
    import sys
    for line in sys.argv[1:]:
        print(native(line))
