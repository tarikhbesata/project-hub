# خط الإنتاج (Video pipeline)

الكود الكامل لملفات خط الإنتاج موجود في آخر الملف ده، في قسم **الكود**. المسارات المذكورة فوق هي مسارات التشغيل على جهاز المونتاج.


How one video goes from a script to a finished file. All numbers are the values in `pipeline/build_short.py`, not estimates. Paths below are the working layout on the render machine.

## 0. What goes in

- One script file per video: plain Arabic narration, one sentence per line.
- Five scene descriptions per Short (eight for the long video), one still each.
- One TTS WAV of the script, read verbatim.

## 1. Script

House rules: Egyptian colloquial, 68–80 words for a 35–40 s Short, hook inside the first two seconds, one fact per line, hedged numbers ("حوالي"), a closing line that pays off. Every claim needs a source that goes into the description. See `prompts/script-template.md`.

## 2. Stills

One still per narrative beat, generated at 2K: `9:16` for Shorts, `16:9` for long form. Each prompt is the beat description plus the fixed house suffix (`prompts/image-prompt-template.md`). Inspect every PNG before use; regenerate anything with eyes, a bare scalp, a wrong skin tone, or any lettering.

`pipeline/parse_scripts.py` splits a batch script file into `/prompts/scripts/<key>.txt` and `/prompts/scenes/<key>_<a..e>.txt` (beat description + suffix), with per-key tweaks for dark scenes and for prompts that tend to draw numerals.

## 3. Voice

Voice **Orus**, native pace. No tempo change, no pitch change, no `atempo` at any stage. The text is never edited after the WAV is generated — captions are matched against what was actually spoken.

## 4. Word timings

```
ffmpeg -v error -i speech.wav -ac 1 -ar 16000 -y /tmp/cap/<key>.wav
python3 pipeline/tr3.py <key>                       # -> /tmp/cap/<key>_m.json
python3 pipeline/align2.py prompts/scripts/<key>.txt \
        /tmp/cap/<key>_m.json /tmp/cap/<key>_al.json
python3 pipeline/clean_caps.py /tmp/cap/<key>_al.json /tmp/cap/<key>_cap.json
```

- `tr3.py`: faster-whisper `small`, `language="ar"`, `word_timestamps=True`, `vad_filter=False`, `beam_size=5`, `temperature=0.0`.
- `align2.py`: normalises Arabic (strips diacritics and tatweel, unifies alef/ya/ta-marbuta), then diff-maps heard words onto script words. A merged or misspelled heard token that covers several script words is split inside its own span (error under one word).
- `clean_caps.py`: strips diacritics and punctuation, keeps a final mark only on the last word of each 3-word window and on the very last word.
- Fixes go in the builder's `fix` dict (per-word text replacement) or `idx` dict (positional override), e.g. `"fix":{"محجر":"محاجر"}`. Never rewrite narration by hand.
- `diff.py <key> <asr.json>` lists the words the ASR got wrong, for building the fix dict.

**Do not prompt the ASR with the script.** It was measured against real pauses: prompting moved words by up to 1.86 s (emu batch) even with equal word counts, and it skipped or looped on several clips. CTC forced alignment was tested and is not usable here (1.2 GB model, killed on load on a machine with under 2 GB RAM).

## 5. Captions

The builder emits one ASS event per word, three words per window, each word positioned individually:

- font `NotoSansArabic-Bold.ttf`, family `Noto Sans Arabic`; PIL-to-libass em scale `K=0.470`; inter-word gap `GAPF=0.14`
- Shorts: size ladder 210→90 with `MAXW=930`, baseline `Y=1300`
- Long: ladder 150→84 with `MAXW=1650`, baseline `Y=680`
- per word: `{\an5\pos(x,Y)\fs<size>\c<colour>}<word>`, gold `&H0042C5F5&` on the word being spoken, white on the rest
- `{\fad(45,0)}` on the first word of a window, `{\fad(0,45)}` on the last

The style line must have exactly 23 fields:

```
Style: Main,Noto Sans Arabic,130,&H00FFFFFF,&H00FFFFFF,&H00101010,&H78000000,-1,0,0,0,100,100,0,0,1,7,3,5,70,70,470,1
```

A 22-field line (missing `&H78000000`) shifts everything after it by one, `ScaleY` becomes 0, and libass draws nothing. Check after every build:

```
grep -m1 "Style: Main" /tmp/build/<key>3.ass | tr ',' '\n' | wc -l    # must be 23
```

Use `ass=` in ffmpeg. `subtitles=` renders Arabic as empty boxes on this build.

## 6. Render (Shorts, 9:16, xfade)

```
cd /tmp/build && IMGS=stills/a.png,stills/b.png,stills/c.png,stills/d.png,stills/e.png \
AUDIO=speech.wav WORDS=/tmp/cap/<key>_cap.json TEMPO=1.0 TAG=_std \
python3 pipeline/build_short.py <key>
```

`pipeline/go.sh <key> <wav>` does the same thing with the default still letters; `pipeline/chk.sh <key>` runs the delivery checks.

Builder internals:

- `T=0.45` xfade duration; `d=(dur+(n-1)*T)/n` per still; offsets `i*(d-T)`
- transitions alternate `slideleft` then `fade` (index even = `slideleft`)
- zoom by still index mod 3: `1+0.06*on/D` centred, `1.05+0.02*on/D` panning, `1.07-0.06*on/D` drifting up
- grading `eq=saturation=1.07:contrast=1.04,vignette=angle=PI/5,noise=alls=5:allf=t+u`
- `-crf 21 -preset veryfast -pix_fmt yuv420p -r 25`, audio `aac 128k`, `+faststart`

## 7. Render (long form, 16:9)

`build_long.py` was not recovered. Its behaviour, from the handoff notes that produced the 4:44 pyramid episode:

- eight segments, `D = 283.84/8`, each rendered separately then concatenated
- `Y=680`, `MAXW=1650`, ladder 150→84, same three zoom moves
- `-crf 21`, or `-b:v 440k -maxrate 580k -bufsize 900k` when the file has to stay small
- a `GRADE` dict holds per-clip brightening, e.g. `6:"eq=saturation=1.07:contrast=1.02:gamma=1.45:brightness=0.025"` for dark stills
- **no fade in / fade out on segments** — fades blink black at every join
- two-part script: `aresample=48000` both parts, concat with a 0.4 s `anullsrc` silence between; total = sum + 0.4

Concat and mux:

```
for i in 0 1 2 3 4 5 6 7; do echo "file '/tmp/build/long_$i.mp4'"; done > list.txt
ffmpeg -y -hide_banner -loglevel error -f concat -safe 0 -i list.txt -c copy long_full.mp4
ffmpeg -y -hide_banner -loglevel error -i long_full.mp4 -i joined.wav \
  -c:v copy -c:a aac -b:a 96k -shortest -movflags +faststart final_long.mp4
```

A 4:44 1080p master lands at 18.3 MB with `VBIT=440k` and `-b:a 96k`.

## 8. Checks before delivery

```
# 1. no black frames
ffmpeg -hide_banner -i OUT.mp4 -vf blackdetect=d=0.02:pix_th=0.10 -an -f null - 2>&1 | grep black_start
# expect no output

# 2. video and audio durations must match
ffprobe -v error -show_entries format=duration,size -of csv=p=0 OUT.mp4
ffprobe -v error -select_streams a -show_entries stream=duration -of csv=p=0 OUT.mp4

# 3. captions actually drawn: count bright pixels in the caption band
python3 -c "
from PIL import Image
for t in ['3','15','26']:
    im=Image.open('chk_'+t+'.png').convert('L').crop((60,1200,1020,1400))
    print(t, sum(1 for p in im.getdata() if p > 235))"
```

Thousands of bright pixels = caption present; near zero = nothing drawn (check the style line). Then look at the frames: caption text must match the word being spoken at that moment, and the picture must pass the still rules.

## 9. Pitfalls that cost a full re-render

1. Caption style line with 22 fields → invisible captions.
2. `-framerate 30` with `zoompan fps=25` → segments 1.2× too long, audio drifts.
3. `fade=t=out` + `fade=t=in` between long-form segments → black blink at every join.
4. `subtitles=` filter → Arabic renders as empty boxes. Use `ass=`.
5. Inline colour tags split the run and libass reverses word order → one positioned event per word.
6. Almarai ExtraBold merges Arabic letter bodies and reads as doubled letters.
7. Dark stills read as a dead screen on a phone.
8. Attachments over 20 MB are refused → deliver a 720p copy or a 440k 1080p.

## 10. Machine notes

- Rendering ran on a single-core box with a 120 s command limit. `zoompan` was too slow there (over 100 s per Short), so the last batch rendered with `scale`+`crop` zoom expressions instead, in two stages: `STAGE=clips` (the five zoomed clips) then `STAGE=final` (xfade + ass + audio). The single-pass builder included here uses `zoompan`; on a slow machine split it the same way or give it more time.
- Launching 20+ image jobs at once made some launches fail; relaunch the failures after the first batch finishes.
- `pip install faster-whisper` once per machine.

## 11. History

The first version of the pipeline drew its scenes in code (PIL shapes) instead of generating images, and used a different TTS voice. Both were replaced on 5 December 2026 by generated stills plus Orus. The drawn-scene code is not included.

---

### 12. مقاطع Flow (image-to-video)

قواعد اتعلّمناها في ٢١ و٢٢ ديسمبر ٢٠٢٦ وإحنا بنولّد مقاطع الحلقة ٣ على Google Flow:

- **التكلفة:** ١٢ وحدة رصيد للمقطع الواحد، مهما كانت مدته. الرصيد اليومي ٥٠، يعني ٤ مقاطع في اليوم.
- **المدة:** إجراء «تحريك الصورة» بيرجّع 4.03 ثانية بدقة 720×1280 و24 إطار/ث. مفيش خيار ٨ ثواني. أي لقطة مكتوبة ٦–٧ ثواني محتاجة كليبين أو حركة كاميرا على الستيل.
- **فلتر حقوق الملكية:** Flow بيرفض البرومبت اللي أول فريم فيه وش شخصية شبه شخصية معروفة، برسالة «مراعاةً لمصالح موفّري محتوى خارجيين»، وبيحسبش الرصيد على الرفض.
- **الحل في المرجع مش في المولّد:** أول فريم للشخصية من ضهرها بالكامل، الوش مش باين، وزاوية وإضاءة مختلفة عن الستيلات القديمة، بيعدّي الفلتر من أول مرة. القاعدة لكل لقطات يوسف: مرجع من ضهره أو بزاوية مش باينة الوش، والحركة في الجسم والإيدين، مش في الراس.
- **الفحص:** تلات فريمات على الأقل (٠.٢ث، المنتصف، الآخر) + كروب مكبّر على الإيدين. الإيد المولّدة ممكن توصل وتدوس الزرار حتى لو البرومبت قال «من غير لمس»، فالرقم بيتقاس بالكادر مش بالتقدير.
- **حلقة ٣، لقطة ٢:** أول ١.٠ ثانية بس صالحة (الإيد طالعة وبتقف عند حرف اللوحة بدون دوس). أول تلامس مع الزرار بيبدأ عند ١.١ ثانية.
- **التحميل:** قائمة Download في Flow ما بتحفظش ملف. الطريقة الشغالة: خد src بتاع عنصر الفيديو بـexecute-js، وبعدها curl على جهاز المونتاج.

---

# الكود

ملفات خط الإنتاج زي ما كانت شغالة. المسارات المطلقة جوه الكود هي مسارات جهاز التشغيل.

### `build_short.py`

```
#!/usr/bin/env python3
# Shorts builder, rebuilt from HANDOFF-video-pipeline.md spec.
# Env: IMGS (comma list), AUDIO, WORDS (cleaned cap json), TEMPO, TAG, FIX, IDX
import os, sys, json, subprocess

key = sys.argv[1]
IMGS = os.environ["IMGS"].split(",")
AUDIO = os.environ["AUDIO"]
WORDS = os.environ["WORDS"]
TEMPO = float(os.environ.get("TEMPO", "1.0"))
TAG = os.environ.get("TAG", "_std")
FIX = json.loads(os.environ.get("FIX", "{}"))
IDX = json.loads(os.environ.get("IDX", "{}"))

BUILD = "/tmp/build"
os.makedirs(BUILD, exist_ok=True)

words = json.load(open(WORDS))
for w in words:
    if w["word"] in FIX:
        w["word"] = FIX[w["word"]]
for pos, ov in IDX.items():
    words[int(pos)].update(ov)

dur = float(subprocess.check_output(
    ["ffprobe", "-v", "error", "-show_entries", "format=duration",
     "-of", "csv=p=0", AUDIO]).strip())

n = len(IMGS)
T = 0.45
d = (dur + (n - 1) * T) / n
DF = max(1, round(d * 25))

# ---------- captions ----------
FONT = "/usr/share/fonts/truetype/noto/NotoSansArabic-Bold.ttf"
K = 0.470
GAPF = 0.14
MAXW = 930
Y = 1300
LADDER = [210, 200, 190, 180, 170, 160, 150, 140, 130, 120, 110, 100, 90]
GOLD = "&H0042C5F5&"
WHITE = "&H00FFFFFF&"

from PIL import ImageFont
_fc = {}
def wwidth(text, size):
    if size not in _fc:
        _fc[size] = ImageFont.truetype(FONT, size)
    return _fc[size].getlength(text) * K

def ass_t(t):
    if t < 0:
        t = 0.0
    h = int(t // 3600)
    m = int((t % 3600) // 60)
    s = t - 3600 * h - 60 * m
    return "%d:%02d:%05.2f" % (h, m, s)

events = []
for i in range(0, len(words), 3):
    win = words[i:i + 3]
    texts = [w["word"] + w.get("mark", "") for w in win]
    size = LADDER[-1]
    for cand in LADDER:
        ws_ = [wwidth(t, cand) for t in texts]
        if sum(ws_) + GAPF * cand * (len(texts) - 1) <= MAXW:
            size = cand
            break
    widths = [wwidth(t, size) for t in texts]
    total = sum(widths) + GAPF * size * (len(texts) - 1)
    x_right = 540 + total / 2
    centers = []
    acc = x_right
    for wd in widths:
        centers.append(acc - wd / 2)
        acc -= wd + GAPF * size
    ws = win[0]["start"]
    we = win[-1]["end"]
    for j, w in enumerate(win):
        segs = ((ws, w["start"], WHITE), (w["start"], w["end"], GOLD),
                (w["end"], we, WHITE))
        for a, b, col in segs:
            if b - a < 0.02:
                continue
            tags = "{\\an5\\pos(%d,%d)\\fs%d\\c%s" % (round(centers[j]), Y, size, col)
            if abs(a - ws) < 0.001:
                tags += "\\fad(45,0)"
            if abs(b - we) < 0.001:
                tags += "\\fad(0,45)"
            tags += "}"
            events.append((a, b, tags + texts[j]))

events.sort(key=lambda e: (e[0], e[1]))
ass_path = os.path.join(BUILD, key + "3.ass")
with open(ass_path, "w") as f:
    f.write("[Script Info]\n"
            "ScriptType: v4.00+\n"
            "PlayResX: 1080\n"
            "PlayResY: 1920\n"
            "WrapStyle: 2\n"
            "ScaledBorderAndShadow: yes\n\n"
            "[V4+ Styles]\n"
            "Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n"
            "Style: Main,Noto Sans Arabic,130,&H00FFFFFF,&H00FFFFFF,&H00101010,&H78000000,-1,0,0,0,100,100,0,0,1,7,3,5,70,70,470,1\n\n"
            "[Events]\n"
            "Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n")
    for a, b, txt in events:
        f.write("Dialogue: 0,%s,%s,Main,,0,0,0,,%s\n" % (ass_t(a), ass_t(b), txt))

# ---------- render ----------
out = "/downloads/final_%s%s.mp4" % (key, TAG)
cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"]
for img in IMGS:
    cmd += ["-loop", "1", "-framerate", "25", "-t", "%.3f" % d, "-i", img]
cmd += ["-i", AUDIO]

fc = []
for i in range(n):
    mv = i % 3
    if mv == 0:
        z = "1+0.06*on/%d" % DF
        x = "iw/2-(iw/zoom/2)"
        y = "ih/2-(ih/zoom/2)"
    elif mv == 1:
        z = "1.05+0.02*on/%d" % DF
        x = "(iw-iw/zoom)*on/%d" % DF
        y = "ih/2-(ih/zoom/2)"
    else:
        z = "1.07-0.06*on/%d" % DF
        x = "iw/2-(iw/zoom/2)"
        y = "(ih-ih/zoom)*on/%d" % DF
    fc.append(
        "[%d:v]scale=1080:1920:force_original_aspect_ratio=increase:force_divisible_by=2,"
        "crop=1080:1920,"
        "zoompan=z='%s':x='%s':y='%s':d=%d:s=1080x1920:fps=25,"
        "eq=saturation=1.07:contrast=1.04,vignette=angle=PI/5,"
        "noise=alls=5:allf=t+u,setsar=1[v%d]" % (i, z, x, y, DF, i))
prev = "[v0]"
for i in range(1, n):
    trans = "slideleft" if (i - 1) % 2 == 0 else "fade"
    off = i * (d - T)
    outl = "[x%d]" % i if i < n - 1 else "[xv]"
    fc.append("%s[v%d]xfade=transition=%s:duration=%.2f:offset=%.3f%s"
              % (prev, i, trans, T, off, outl))
prev = outl
if n == 1:
    fc.append("[v0]copy[xv]")
fc.append("[xv]ass=%s:fontsdir=/usr/share/fonts/truetype/noto,format=yuv420p[vout]" % ass_path)
af = "[%d:a]aresample=48000" % n
if TEMPO != 1.0:
    af += ",atempo=%.3f" % TEMPO
af += "[aout]"
fc.append(af)

cmd += ["-filter_complex", ";".join(fc),
        "-map", "[vout]", "-map", "[aout]",
        "-r", "25", "-crf", "21", "-preset", "veryfast",
        "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", out]
print("running:", key, "d=%.3f" % d, "n=%d" % n, "->", out)
subprocess.run(cmd, check=True)
print("done", out)
```

### `tr3.py`

```
import sys, json
from faster_whisper import WhisperModel

keys = sys.argv[1:]
model = WhisperModel("small", device="cpu", compute_type="int8")
for key in keys:
    segments, _ = model.transcribe(
        f"/tmp/cap/{key}.wav", language="ar", word_timestamps=True,
        vad_filter=False, beam_size=5, temperature=0.0)
    out = []
    for seg in segments:
        for w in seg.words:
            out.append({"word": w.word, "start": round(float(w.start), 3),
                        "end": round(float(w.end), 3)})
    with open(f"/tmp/cap/{key}_m.json", "w") as f:
        json.dump(out, f, ensure_ascii=False)
    print(key, len(out), "words")
```

### `align2.py`

```
import sys, json, re, difflib

def norm(w):
    w = re.sub(r'[ً-ٰٟـ]', '', w)
    w = w.replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا').replace('ٱ', 'ا')
    w = w.replace('ى', 'ي').replace('ئ', 'ي').replace('ؤ', 'و')
    w = w.replace('ة', 'ه')
    w = re.sub(r'[^\w]', '', w, flags=re.UNICODE)
    return w

script_path, asr_path, out_path = sys.argv[1], sys.argv[2], sys.argv[3]
swords = open(script_path).read().split()
asr = json.load(open(asr_path))
sn = [norm(w) for w in swords]
an = [norm(a["word"]) for a in asr]
sm = difflib.SequenceMatcher(None, sn, an, autojunk=False)
res = [{"word": w, "start": None, "end": None} for w in swords]
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "delete":
        continue
    a0 = asr[j1]["start"]
    a1 = asr[j2 - 1]["end"]
    cnt = i2 - i1
    span = (a1 - a0) / cnt if cnt else 0.0
    for k in range(cnt):
        res[i1 + k]["start"] = round(a0 + k * span, 3)
        res[i1 + k]["end"] = round(a0 + (k + 1) * span, 3)
times = [(i, r["start"], r["end"]) for i, r in enumerate(res) if r["start"] is not None]
for i, r in enumerate(res):
    if r["start"] is None:
        prev = next((p for p in reversed(times) if p[0] < i), None)
        nxt = next((p for p in times if p[0] > i), None)
        ps = prev[2] if prev else 0.0
        ne = nxt[1] if nxt else ps + 0.3
        r["start"] = round(ps, 3)
        r["end"] = round(ne, 3)
for i in range(1, len(res)):
    if res[i]["start"] < res[i - 1]["start"]:
        res[i]["start"] = res[i - 1]["start"]
    if res[i]["end"] < res[i]["start"] + 0.05:
        res[i]["end"] = res[i]["start"] + 0.05
with open(out_path, "w") as f:
    json.dump(res, f, ensure_ascii=False)
print("aligned", len(res), "script words vs", len(asr), "asr words")
```

### `clean_caps.py`

```
import sys, json, re

al = json.load(open(sys.argv[1]))
DIAC = re.compile(r'[ً-ٰٟـ]')
PUNCT = set('.,،؛؟?!…:;«»"\'()[]{}–—-')
out = []
for w in al:
    t = DIAC.sub('', w["word"])
    mark = ""
    while t and t[-1] in PUNCT:
        mark = t[-1] + mark
        t = t[:-1]
    while t and t[0] in PUNCT:
        t = t[1:]
    out.append({"word": t, "mark": mark, "start": w["start"], "end": w["end"]})
for i in range(0, len(out), 3):
    win = out[i:i + 3]
    for j, w in enumerate(win):
        if j != len(win) - 1:
            w["mark"] = ""
if not out[-1]["mark"]:
    out[-1]["mark"] = "."
with open(sys.argv[2], "w") as f:
    json.dump(out, f, ensure_ascii=False)
print("cleaned", len(out))
```

### `parse_scripts.py`

```
import re, os

KEYS = {1: "emu", 2: "concrete", 3: "hatshepsut", 4: "mummy", 5: "ainjalut",
        6: "cats", 7: "biruni"}
LETTERS = "abcde"

SUFFIX = (" Painterly warm historical illustration with rich color and fine "
          "detail, cinematic composition. Every person in the scene, including "
          "background figures, has a blank featureless face, completely smooth, "
          "with no eyes, no nose and no mouth. Every head is covered by hair, a "
          "hood, a turban, a cap, a hat or a cloth wrap with visible texture; no "
          "bare bald heads anywhere. Main characters have a warm soft-beige "
          "middle skin tone, halfway between pale ivory and sun-warmed tan. No "
          "text, no letters, no numbers, no calligraphy and no watermarks "
          "anywhere in the image. Bright, warm, high-key lighting that stays "
          "clearly readable on a dim phone screen; never a dark or near-black "
          "scene.")

def tweak(key, idx, p):
    if key == "ainjalut" and idx == 0:
        p = p.replace("burning at night,",
                      "burning at dusk under a bright orange fire-lit sky,")
    if key == "biruni" and idx == 1:
        p = p.replace("engraved Arabic numerals",
                      "engraved geometric rings and star markings")
    return p

src = open("/downloads/scripts-fa49ba5d.txt").read()
parts = re.split(r'===\s*(\d+)\.\s*(.+?)\s*===', src)
os.makedirs("/downloads/prompts/scripts", exist_ok=True)
os.makedirs("/downloads/prompts/scenes", exist_ok=True)
count = 0
for k in range(1, len(parts), 3):
    num = int(parts[k])
    body = parts[k + 2]
    key = KEYS[num]
    m = re.search(r'Script:\s*\n(.*?)\nStills:\s*\n(.*)', body, re.S)
    script, stills = m.group(1).strip(), m.group(2)
    with open("/downloads/prompts/scripts/%s.txt" % key, "w") as f:
        f.write(script + "\n")
    lines = re.findall(r'^\s*\d+\.\s+(.+)$', stills, re.M)
    assert len(lines) == 5, (key, len(lines))
    for i, p in enumerate(lines):
        p = tweak(key, i, p.strip())
        with open("/downloads/prompts/scenes/%s_%s.txt" % (key, LETTERS[i]), "w") as f:
            f.write(p + SUFFIX + "\n")
    count += 1
print("parsed", count, "scripts")
```

### `diff.py`

```
import sys, json, difflib
sys.argv=[sys.argv[0]]+sys.argv[1:]
exec(open('/downloads/pipeline/align2.py').read().split("script_path")[0])
key, asrf = sys.argv[1], sys.argv[2]
sw=open(f'/downloads/prompts/scripts/{key}.txt').read().split()
a=json.load(open(asrf))
sn=[norm(w) for w in sw]; an=[norm(x['word']) for x in a]
sm=difflib.SequenceMatcher(None,sn,an,autojunk=False)
for t,i1,i2,j1,j2 in sm.get_opcodes():
    if t!='equal': print(t, sw[i1:i2], '<->', [x['word'] for x in a[j1:j2]], a[j1]['start'] if j1<len(a) else '')```

### `go.sh`

```
#!/bin/bash
# usage: go.sh key wavpath [stills as letters, default abcde]
key=$1; wav=$2
export IMGS=$(for l in a b c d e; do printf "/downloads/${key}_$l.png,"; done | sed 's/,$//')
[ -n "$IMGOVR" ] && export IMGS=$IMGOVR
export AUDIO=$wav WORDS=/tmp/cap/${key}_cap.json TEMPO=1.0 TAG=_std
cd /tmp/build
STAGE=${STAGE:-clips} python3 /downloads/pipeline/build_short.py $key```

### `chk.sh`

```
#!/bin/bash
key=$1; O=/downloads/final_${key}_std.mp4
echo "black:"; ffmpeg -hide_banner -i $O -vf blackdetect=d=0.02:pix_th=0.10 -an -f null - 2>&1 | grep black_start
ffprobe -v error -show_entries format=duration,size -of csv=p=0 $O; ffprobe -v error -select_streams a -show_entries stream=duration -of csv=p=0 $O; ffprobe -v error -select_streams v -show_entries stream=duration -of csv=p=0 $O
echo -n "stylefields "; grep -m1 "Style: Main" /tmp/build/${key}3.ass | tr ',' '\n' | wc -l
for t in 3 15 26; do ffmpeg -v error -ss $t -i $O -frames:v 1 -y /downloads/chk_${key}_$t.png; done
python3 -W ignore -c "
from PIL import Image
for t in ['3','15','26']:
    im=Image.open('/downloads/chk_${key}_'+t+'.png').convert('L').crop((60,1200,1020,1400))
    print(t,sum(1 for p in im.getdata() if p>235))"```
