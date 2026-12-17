# Agent A: Math City
A maths shooting game for a 12-year-old. NCERT Class 7 Ganita Prakash, Part 2 only.

## Stack
- FastAPI (main.py) + vanilla HTML/CSS/JS. No frameworks, no build step.
- Groq for hints, mistake coaching and boss taunts.
- Deployed on Render free tier. A push to main auto-deploys.

## Run
pip install -r requirements.txt
GAME_PASSCODE=test uvicorn main:app --reload

## Rules
- Never work on or push to main. Use the phase branch.
- Answers are computed in code, never by the LLM.
- Every question has exactly one correct option.
- The game must work if Groq is down.
- Keep the passcode, rate limit and prompt allowlist in main.py.
- Never commit API keys or .env.
- One file per chapter in chapters/. No chapter logic in the engine.
- Questions follow the chapter PDFs in docs/ncert/. Don't invent syllabus.
- Simple English, no violence beyond cartoon robots. Must work on mobile.

## How to work
- Show a plan and wait for my approval before editing.
- Small steps. Run tests and commit after each one.
- At the end, tell me how to test it myself in under 2 minutes.