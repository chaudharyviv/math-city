"""Agent A: Math City - FastAPI + Groq, built for Render's free tier."""
import os, re, secrets, time
from collections import deque
from pathlib import Path

import httpx
from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.responses import FileResponse
from fastapi.security import HTTPBasic, HTTPBasicCredentials

KEY = os.environ.get("GROQ_API_KEY", "")
MODEL = os.environ.get("GROQ_MODEL", "qwen/qwen3.8-27b")
URL = os.environ.get("GROQ_URL", "https://api.groq.com/openai/v1/chat/completions")
PASSCODE = os.environ.get("GAME_PASSCODE", "")
PER_MINUTE = int(os.environ.get("AI_CALLS_PER_MINUTE", "20"))

ROOT = Path(__file__).parent
app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
basic = HTTPBasic()


def gate(c: HTTPBasicCredentials = Depends(basic)):
    if not PASSCODE or not secrets.compare_digest(c.password.encode(), PASSCODE.encode()):
        raise HTTPException(401, "Wrong passcode", {"WWW-Authenticate": "Basic"})


# Only questions the game itself can produce are allowed into a prompt.
ALLOWED = [re.compile(p) for p in (
    r"[\d.()−+×÷ ]+= \?",
    r"\d+x [+−] \d+ = [-−]?\d+\.  x = \?",
    r"\d+\(x \+ \d+\) = \d+\.  x = \?",
    r"If x = \d+, then \d+x \+ \d+ = \?",
    r"One pen costs ₹\d+(\.\d+)?\. How many rupees do \d+ pens cost\?",
    r"A ribbon \d+(\.\d+)? m long is cut into \d+ equal pieces\. Length of each piece in metres\?",
    r"Idli on multiples of \d+, vada on multiples of \d+\. First number to get both\?",
    r"What is the (HCF|LCM) of \d+ and \d+\?",
    r"Square tiles must cover a \d+ ft by \d+ ft floor exactly\. Biggest tile side in ft\?",
    r"Pack \d+ kg and \d+ kg of rice separately in equal bags, none left\. Heaviest bag in kg\?",
    r"Strips of \d+ cm and \d+ cm make two torans of equal length\. Shortest length in cm\?",
)]
SYSTEM = ("You speak inside a maths game for a 12-year-old in India. Use simple English. "
          "Reply with ONE short sentence, under 25 words. Be kind and clean. No markdown.")


def prompt(d):
    kind = d.get("kind")
    if kind == "taunt":
        h = d.get("health")
        if not isinstance(h, int) or not 0 <= h <= 100:
            return None
        return f"You are Algebrotron, a silly robot villain with {h}% health. Say one funny, harmless taunt to Agent. No numbers."
    q = d.get("q")
    if not isinstance(q, str) or len(q) > 100 or not any(p.fullmatch(q) for p in ALLOWED):
        return None
    if kind == "hint":
        return f"Question: {q}\nGive a hint about the first step only. Do not solve it. Do not use any numbers."
    if kind == "coach":
        return f"The student missed: {q}\nExplain the key idea or rule for this type of question. Do not calculate or give the answer."
    return None


calls: deque = deque()


def allowed_now():
    now = time.monotonic()
    while calls and now - calls[0] > 60:
        calls.popleft()
    if len(calls) >= PER_MINUTE:
        return False
    calls.append(now)
    return True


@app.get("/healthz")
def healthz():
    return {"ok": True}


@app.get("/", dependencies=[Depends(gate)])
def home():
    return FileResponse(ROOT / "index.html")


@app.get("/lib.js", dependencies=[Depends(gate)])
def lib():
    return FileResponse(ROOT / "lib.js", media_type="text/javascript")


@app.get("/chapters/{name}", dependencies=[Depends(gate)])
def chapter(name: str):
    path = ROOT / "chapters" / name
    if not re.fullmatch(r"ch[1-7]\.js", name) or not path.is_file():
        raise HTTPException(404)
    return FileResponse(path, media_type="text/javascript")


@app.post("/ai", dependencies=[Depends(gate)])
async def ai(request: Request):
    try:
        d = await request.json()
        p = prompt(d)
    except Exception:
        return {"text": ""}
    if not p or not KEY or not allowed_now():
        return {"text": ""}
    body = {"model": MODEL, "max_tokens": 60,
            "messages": [{"role": "system", "content": SYSTEM}, {"role": "user", "content": p}]}
    if "qwen3" in MODEL:
        body["reasoning_effort"] = "none"
    try:
        async with httpx.AsyncClient(timeout=4) as c:
            r = await c.post(URL, json=body, headers={"Authorization": f"Bearer {KEY}"})
            r.raise_for_status()
            text = r.json()["choices"][0]["message"]["content"] or ""
    except Exception as e:
        print("Groq unavailable:", type(e).__name__, getattr(getattr(e, "response", None), "text", "")[:300], flush=True)
        return {"text": ""}
    text = re.sub(r"<think>.*?(</think>|$)", "", text, flags=re.S).strip()
    if d["kind"] == "hint" and re.search(r"\d", text):
        return {"text": ""}
    return {"text": text[:220]}
