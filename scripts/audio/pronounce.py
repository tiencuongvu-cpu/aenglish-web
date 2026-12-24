"""One pronunciation fix for every Aenglish recording (Kokoro + espeak). Use it in every script that makes audio:

    from pronounce import fix_voice
    k = Kokoro(...); fix_voice(k)            # every k.create(text) after this reads the text like a native speaker
    tk = Tokenizer(); fix_tokenizer(tk)      # for scripts that call tk.phonemize themselves

On its own the voice gets these wrong: IELTS ("eelts"; natives say EYE-elts), Aenglish ("EENG-lish"; it is
"A English"), years ("nineteen hundred and seventy-seven"; natives say "nineteen seventy-seven"), decades
("1990s"), money ("dollar one million"), times ("6:30"), "e.g.", "vs", "/", "=", "→", "3x", "25m", ranges
with no "to" (A1–C2, Band 5–7, 2025–26), some short forms (WHO, ICCT, CSIRO, ULIS, CEFR, VND) and names
(Kyoto, Huế, Ho Chi Minh, São Paulo; see NAMES).
To add a word: put it in SPELL (said letter by letter), SAY (written the way it sounds) or PHONES (exact
sounds), run `python3 scripts/audio/pronounce.py` to check, then re-record only the clips that contain it.
"""
import re

ONES = "zero one two three four five six seven eight nine".split()
TENS_PLURAL = {1: "tens", 2: "twenties", 3: "thirties", 4: "forties", 5: "fifties", 6: "sixties", 7: "seventies", 8: "eighties", 9: "nineties"}
TEENS_PLURAL = {10: "tens"}


def year_words(y: int) -> str:
    """1977 -> '19 77', 1905 -> '19 oh 5', 1900 -> '19 hundred', 2000 -> '2000', 2007 -> '2007', 2024 -> '20 24'."""
    hi, lo = divmod(y, 100)
    if 2000 <= y <= 2009:
        return str(y)
    if lo == 0:
        return f"{hi} hundred"
    if lo < 10:
        return f"{hi} oh {lo}"
    return f"{hi} {lo}"


def decade_words(y: int) -> str:
    """1990s -> '19 nineties', 1500s -> '15 hundreds', 2000s -> 'two thousands', 2010s -> '20 tens'."""
    hi, lo = divmod(y, 100)
    if y == 2000:
        return "two thousands"
    if lo == 0:
        return f"{hi} hundreds"
    return f"{hi} {TENS_PLURAL[lo // 10]}"


def _year(m):
    return year_words(int(m.group(1)))


def _year_range(m):
    a, b = int(m.group(1)), m.group(2)
    if len(b) == 2:
        return f"{year_words(a)} to {b}"
    return f"{year_words(a)} to {year_words(int(b))}"


def _time(m):
    h, mm, ap = int(m.group(1)), m.group(2), (m.group(3) or "").lower().replace(".", "")
    if mm == "00":
        words = f"{h}" + ("" if ap else " o'clock")
    elif mm.startswith("0"):
        words = f"{h} oh {int(mm)}"
    else:
        words = f"{h} {mm}"
    return words + (f" {ap[0]} m" if ap else "")


CURRENCY = {"$": ("dollar", "dollars"), "£": ("pound", "pounds"), "€": ("euro", "euros")}
SCALE = {"m": "million", "bn": "billion", "k": "thousand", "million": "million", "billion": "billion", "thousand": "thousand", "trillion": "trillion"}


def _money(m):
    one, many = CURRENCY[m.group(1)]
    amount, scale = m.group(2), (m.group(3) or "").strip().lower()
    scale = SCALE.get(scale, "")
    word = one if amount == "1" and not scale else many
    return f"{amount} {scale + ' ' if scale else ''}{word}"


def _dong(m):
    amount = m.group(1)
    if re.fullmatch(r"\d{1,3}(?:\.\d{3})+", amount):  # 3.000.000 (Vietnamese style) -> 3,000,000
        amount = amount.replace(".", ",")
    return f"{amount} dong"


# Said letter by letter (natives spell these).
SPELL = ["ICCT", "CSIRO", "ULIS", "CEFR", "VND", "HCMC", "GPA", "WID", "ZOF"]
# Written the way natives say them (the voice reads the right-hand side).
SAY = {
    r"\(WHO\)": "(W H O)",
    r"\b([Tt])he WHO\b": r"\1he W H O",
    r"\bSEA Games\b": "Sea Games",
    r"H[àa] N[ộo]i": "Hanoi",  # the voice spells the Vietnamese letters out
    r"H[ồo] Ch[íi] Minh": "Ho Chi Minh",
    r"\be\.g\.,?": "for example,",
    r"\bi\.e\.,?": "that is,",
    r"\bvs\.?(?=\s)": "versus",
    r"\b11\.11\b": "eleven eleven",
    r"\bPM2\.5\b": "P M two point five",
}

# Names the voice reads wrongly (24 Dec 2026, Vu's round 4): spelled the way a native speaker says them.
# Only the spoken text changes; the page still shows the real spelling. Checked by espeak sounds, see NAME_SOUNDS.
NAMES = {
    # Vietnamese places and names (Vietnamese "ph" = f, "nh" = ny, "th" = t, "gi" = z, "u" = oo)
    r"\bHo Chi Minh\b": "Ho Chee Minh",
    r"\bHue\b": "Whey",
    r"\bNha(?= Trang\b)": "Nee-ah",
    r"(?<=\bPhong )Nha\b": "Nee-ah",
    r"\bHoan(?= Kiem\b)": "Hoo-an",
    r"\bNhat\b": "Nee-at",
    r"\bPhuc\b": "Fook",
    r"\bDuc\b": "Dook",
    r"\bTruc\b": "Trook",
    r"\bBien\b": "Bee-en",
    r"\bHuong\b": "Hoo-ong",
    r"\bHoang\b": "Whang",
    r"\bHoa\b": "Hoo-wah",
    r"\bQuang\b": "Kwang",
    r"\bThao\b": "Tao",
    r"\bTuan\b": "Twan",
    r"\bGiang\b": "Zahng",
    r"\bNguyen\b": "Win",
    # Places and people elsewhere
    r"\bKyoto\b": "Keyohto",
    r"\bJaneiro\b": "Jineeroh",
    r"(?<=S[ãa]o )Paulo\b": "Powlow",
    r"\bPicchu\b": "Peekchoo",
    r"\bAlentejo\b": "Ahlentayzhoo",
    r"\bL'Aquila\b": "Lah-kwila",
    r"\bSongkran\b": "Song-krahn",
    r"\bMochi\b": "Mowchee",
    r"\bFloreana\b": "Floreeahna",
    r"\bOkj[öo]kull\b": "Ock-yer-kootl",
    r"\bAguarico\b": "Ahgwa-reeko",
    r"\bDyfi\b": "Duvvy",
    r"\bFalun\b": "Fah-lun",
    r"\bQian\b": "Chee-en",
    r"\bZhang\b": "Jahng",
    r"\bJiankui\b": "Jee-en-kway",
    r"\bWhorf\b": "Wharf",
    r"\bSimard\b": "See-mard",
    r"\bPariser\b": "Parisser",
    r"\bSatheesh\b": "Sa-teesh",
    r"\bNjoroge\b": "Njoraw-gay",
    r"\bKariuki\b": "Kahree-ookee",
    r"\bJacquie\b": "Jacky",
}
SAY.update(NAMES)

TEXT = [
    # Ranges first, so their parts are read as the right kind of number.
    (re.compile(r"\b([ABC][12])\s*[–—-]\s*([ABC][12])\b"), r"\1 to \2"),                 # A1–C2
    (re.compile(r"(?<![\d,.])(1[1-9]\d\d|20\d\d)\s*[–—-]\s*(\d{2}|1[1-9]\d\d|20\d\d)(?![\d,])"), _year_range),  # 2025–26
    (re.compile(r"(?<![\d,.])(1[1-9]\d0|20[0-9]0)'?s\b"), lambda m: decade_words(int(m.group(1)))),           # 1990s
    (re.compile(r"(?<![\w.-])(\d{1,4}(?:\.\d)?)\s*[–—]\s*(\d{1,4}(?:\.\d)?)(?![\w-]|[.,]\d)"), r"\1 to \2"),         # 5–7
    (re.compile(r"(?<![\w.,-])(\d{1,3}(?:\.\d)?)-(\d{1,3}(?:\.\d)?)(?![\w-]|[.,]\d)"), r"\1 to \2"),                 # 3-4
    # Times and money before plain numbers.
    (re.compile(r"\b(\d{1,2})[:.](\d{2})\s*(am|pm|a\.m\.|p\.m\.)(?!\w)", re.I), _time),
    (re.compile(r"\b(\d{1,2}):(\d{2})()\b(?!\s*(?:am|pm|a\.m\.|p\.m\.))", re.I), _time),
    (re.compile(r"([$£€])\s?((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)(\s?(?:million|billion|trillion|thousand|bn|m|k)\b)?"), _money),
    (re.compile(r"(\d[\d,.]*\d|\d)\s?(?:đ|VNĐ|VND|vnd)(?!\w)"), _dong),
    # Years: 1100–2099 on their own (not 1,500 or 15.00).
    (re.compile(r"(?<![\d,.$£€])(1[1-9]\d\d|20[1-9]\d)(?!\d|,\d|%|\.\d|\s?(?:m|km|kg|metres|meters|people|words|km2)\b)"), _year),
    # Symbols in notes.
    (re.compile(r"\b[Ee]ither/or\b"), "either-or"),
    (re.compile(r"\s+/\s+|(?<=[A-Za-z])/(?=[A-Za-z])"), " or "),
    (re.compile(r"\bMs\.?(?= [A-Z])"), "Miz"),
    (re.compile(r"\b([ap])\.m\.(?=\s+[A-Z]|\s*$)"), r"\1 m."),
    (re.compile(r"\b([ap])\.m\.?"), r"\1 m"),
    (re.compile(r"(?<![\d.,])(\d+)\.0(?![\d])"), r"\1 point oh"),
    (re.compile(r"°C\b"), " degrees Celsius"),
    (re.compile(r"°F\b"), " degrees Fahrenheit"),
    (re.compile(r"\s+\+\s+"), " and "),
    (re.compile(r"\s+=\s+"), " means "),
    (re.compile(r"\s*(?:→|->)\s*"), " to "),
    (re.compile(r"(?<=\d)x(?=\s|$|[,.])"), " times"),
    (re.compile(r"(?<![$£€\d.,])(\d{1,3}(?:,\d{3})*|\d+)m(?=\s|$|[,.;)])"), r"\1 metres"),
    (re.compile(r"(?<![$£€\d.,])(\d{1,3}(?:,\d{3})*|\d+)km(?=\s|$|[,.;)])"), r"\1 kilometres"),
]
TEXT[0:0] = [(re.compile(k), v) for k, v in SAY.items()]

# Spelled words, postcodes and phone numbers (shared with the course audio, 17 Dec 2026).
_DIGIT = "oh one two three four five six seven eight nine".split()
_LETTER = r"(?:double [A-Z]|[A-Z])"
TEXT[0:0] = [
    # M-A-R-T-I-N -> M, A, R, T, I, N (the letter A is then "ay", with a short pause between letters).
    (re.compile(rf"\b{_LETTER}(?:-{_LETTER}){{2,}}\b"), lambda m: ", ".join(m.group(0).split("-"))),
    # UK postcodes: BH7 2QN -> B H 7, 2 Q N.
    (re.compile(r"\b([A-Z]{1,2})(\d{1,2}) (\d)([A-Z]{2})\b"), lambda m: f"{' '.join(m.group(1))} {m.group(2)}, {m.group(3)} {' '.join(m.group(4))}"),
    # Phone numbers: 0161 496 0000 -> oh one six one, four nine six, oh oh oh oh.
    # UK mobiles: 07931 448260 -> oh seven nine three one, four four eight, two six oh (six digits read as two threes).
    (re.compile(r"(?<![\d,.])0\d{2,4}(?: \d{3,6}){1,3}(?![\d,.]\d)"),
     lambda m: ", ".join(" ".join(_DIGIT[int(d)] for d in g)
                         for part in m.group(0).split() for g in ([part[:3], part[3:]] if len(part) == 6 else [part]))),
]
TEXT += [(re.compile(rf"\b{w}\b"), " ".join(w)) for w in SPELL]

# Exact sounds (espeak IPA) for words the voice says wrongly.
PHONES = [
    ("ˈiːlts", "ˈaɪɛlts"),          # IELTS: EYE-elts
    ("ˈiːŋɡlɪʃ", "ˌeɪ ˈɪŋɡlɪʃ"),    # Aenglish: A English
    ("kˈɒvɪd", "kˈəʊvɪd"),          # COVID (UK)
    ("tˈɛsɒl", "tˈiːsɒl"),          # TESOL
]


def fix_text(text: str) -> str:
    for rx, rep in TEXT:
        text = rx.sub(rep, text)
    return re.sub(r"[ \t]{2,}", " ", text)


def fix_phones(ph: str) -> str:
    for a, b in PHONES:
        ph = ph.replace(a, b)
    return ph


def fix_tokenizer(tk):
    orig = tk.phonemize
    if getattr(orig, "_aenglish", False):
        return tk

    def phonemize(text, lang="en-us", *a, **kw):
        return fix_phones(orig(fix_text(text), lang, *a, **kw))

    phonemize._aenglish = True
    tk.phonemize = phonemize
    return tk


def fix_voice(k):
    fix_tokenizer(k.tokenizer)
    return k


# Each line: text -> the words the voice must say (checked by running this file).
EXAMPLES = {
    "The IELTS test": "The IELTS test",
    "Core English A1–C2": "Core English A1 to C2",
    "Academic IELTS Band 5–7 and 8+.": "Academic IELTS Band 5 to 7 and 8+.",
    "In 1977, scientists": "In 19 77, scientists",
    "In the 2025–26 season": "In the 20 25 to 26 season",
    "in the 1990s and 1500s": "in the 19 nineties and 15 hundreds",
    "by 2050.": "by 20 50.",
    "in 2007 and 1900": "in 2007 and 19 hundred",
    "a $1 million prize; a bag costs $2.": "a 1 million dollars prize; a bag costs 2 dollars.",
    "It costs £165, and $1,250 a year.": "It costs 165 pounds, and 1,250 dollars a year.",
    "My mobile is 07931 448260.": "My mobile is oh seven nine three one, four four eight, two six oh.",
    "Only 3.000.000 đ or 2,100,000đ": "Only 3,000,000 dong or 2,100,000 dong",
    "It starts at 6:30 pm or 9:00.": "It starts at 6 30 p m or 9 o'clock.",
    "the World Health Organization (WHO)": "the World Health Organization (W H O)",
    "then vs now, yes / no / maybe": "then versus now, yes or no or maybe",
    "Ms Lan meets Mrs Hoa at 9 a.m. and leaves at 5 p.m.": "Miz Lan meets Mrs Hoo-wah at 9 a m and leaves at 5 p m.",
    "My name is M-A-R-T-I-N, postcode BH7 2QN, phone 0161 496 0000.": "My name is M, A, R, T, I, N, postcode B H 7, 2 Q N, phone oh one six one, four nine six, oh oh oh oh.",
    "Band 5.0 to 7.0, either/or, 41°C, Fansipan is 3,143m": "Band 5 point oh to 7 point oh, either-or, 41 degrees Celsius, Fansipan is 3,143 metres",
    "name + location, quality = value, 25m → 400m, 3x week": "name and location, quality means value, 25 metres to 400 metres, 3 times week",
    "the CEFR levels and ULIS": "the C E F R levels and U L I S",
    "e.g. apples, etc.": "for example, apples, etc.",
    "1,500 people and 28.8% in PM2.5": "1,500 people and 28.8% in P M two point five",
    "pages 3-4, the 11.11 sales": "pages 3 to 4, the eleven eleven sales",
    "the Hà Nội exam and Hồ Chí Minh City": "the Hanoi exam and Ho Chee Minh City",
    "From Kyoto to Hue, Nha Trang and São Paulo, Mr Phuc met Ms Nguyen Thi Hoa.": "From Keyohto to Whey, Nee-ah Trang and São Powlow, Mr Fook met Miz Win Thi Hoo-wah.",
}

if __name__ == "__main__":
    bad = 0
    for src, want in EXAMPLES.items():
        got = fix_text(src)
        if got != want:
            bad += 1
            print(f"WRONG: {src!r}\n  got  {got!r}\n  want {want!r}")
    print("pronounce: all examples right" if not bad else f"pronounce: {bad} wrong")
    raise SystemExit(1 if bad else 0)
