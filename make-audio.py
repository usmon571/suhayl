"""Makes the listening recordings in audio/ with an offline computer voice (Piper).

Setup: pip install piper-tts; npm install @breezystack/lamejs in some folder and point NODE_PATH at its node_modules; download ar_JO-kareem-medium.onnx and its .json
from https://huggingface.co/rhasspy/piper-voices. Run: python make-audio.py voice.onnx [--all] [--part 0/3]
Existing files are kept unless --all is given, so human recordings are never overwritten by accident.
"""
import io, json, pathlib, re, subprocess, sys, wave
import numpy as np
try: from piper_tts import PiperVoice, SynthesisConfig
except ImportError: from piper import PiperVoice, SynthesisConfig

here = pathlib.Path(__file__).parent
JS = """const fs=require('fs'),vm=require('vm');const r=(f,n)=>vm.runInNewContext(fs.readFileSync(f,'utf8')+';'+n,{});
const out={};for(const s of r('data.js','SETS'))if(s.type==='listen')out[s.id]=[s.text];
for(const a of r('articles.js','ARTICLES'))a.paras.forEach((p,i)=>out[`${a.id}-${i+1}`]=[p[0]]);
for(const l of [...r('course-a1.js','COURSE_A1'),...r('course-a2.js','COURSE_A2')]){l.words.forEach((w,i)=>out[`${l.id}-w${i+1}`]=[w[0]]);const t=l.text.lines.map(x=>x[0]);out[`${l.id}-t`]=l.text.talk?t:[t.map(x=>/[.؟!]$/.test(x)?x:x+'.').join(' ')];}
for(const m of r('mock-data.js','MOCKS'))m.listen.forEach((p,i)=>p.tracks.forEach((t,j)=>out[`${m.id}-${i+1}-${j+1}`]=[].concat(t)));
process.stdout.write(JSON.stringify(out))"""
tracks = json.loads(subprocess.run(["node", "-e", JS], cwd=here, capture_output=True, check=True).stdout.decode("utf8"))
MP3 = """const fs=require('fs');const {Mp3Encoder}=require('vm').runInThisContext(fs.readFileSync(require.resolve('@breezystack/lamejs'),'utf8')+';lamejs');const b=fs.readFileSync(0),x=new Int16Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length));
const e=new Mp3Encoder(1,+process.argv[1],48),o=[];for(let i=0;i<x.length;i+=1152)o.push(Buffer.from(e.encodeBuffer(x.subarray(i,i+1152))));o.push(Buffer.from(e.flush()));process.stdout.write(Buffer.concat(o))"""
voice = PiperVoice.load(sys.argv[1]); RATE = voice.config.sample_rate
(here / "audio").mkdir(exist_ok=True)

def speak(text, second):
    text = text.replace("ﷺ", "صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ")
    # Before a pause Arabic drops the final short vowel or tanwin; -an becomes a long a
    text = re.sub(r"\u064B?(\u0627)\u064B?(?=[\s»]*[،.؟:؛!]|\s*$)", r"\1", text)
    # (a single letter with its vowel, as in the first lessons, keeps it)
    text = re.sub(r"(?<!^[\u0621-\u064A])(?<!\s[\u0621-\u064A])[\u064B-\u0650](?=[»\s]*[،.؟:؛!]|\s*$)", "", text)
    parts = []
    for sentence in re.split(r"(?<=[.؟:؛])\s+", text):  # a pause after every sentence
        buf = io.BytesIO()
        with wave.open(buf, "wb") as w: voice.synthesize_wav(sentence, w, syn_config=SynthesisConfig(length_scale=1.3 if second else 1.12))
        buf.seek(0)
        x = np.frombuffer(wave.open(buf).readframes(10**9), np.int16).astype(np.float32)
        if second: x = np.interp(np.arange(0, len(x) - 1, 1.16), np.arange(len(x)), x)  # higher pitch for the second speaker
        parts += [x, np.zeros(int(RATE * .4), np.float32)]
    return np.concatenate(parts)

total = 0
part, of = map(int, sys.argv[sys.argv.index('--part') + 1].split('/')) if '--part' in sys.argv else (0, 1)  # to run several copies at once
for name, lines in list(tracks.items())[part::of]:
    path = here / "audio" / f"{name}.mp3"
    if path.exists() and "--all" not in sys.argv: continue
    x = np.concatenate([np.zeros(int(RATE * .3), np.float32)] + [speak(t, i % 2) for i, t in enumerate(lines)])
    x = (x / max(1, np.abs(x).max()) * 29000).astype(np.int16)
    path.write_bytes(subprocess.run(["node", "-e", MP3, str(RATE)], input=x.tobytes(), capture_output=True, check=True).stdout); total += len(x) / RATE
    print(f"{name} {len(x) / RATE:.0f}s", flush=True)
print(f"done, {total / 60:.1f} min")
