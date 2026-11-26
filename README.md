# Funniest One-Line Out-of-Office Reply

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8/mochhidayah/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)
[![reward](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8/mochhidayah/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)

One line. One laugh. The program assembles a single out-of-office reply
from four beats — apology, return date, handoff, punchline — and writes it
to `/output/entry.txt` for the make.fun judge.

## The line

> Sorry — I'm away until Monday. Your email has been forwarded to Future Me, who is also ignoring it.

99 characters, one line, no setup to explain afterwards.

## Run

```sh
node main.ts            # writes /output/entry.txt (sandbox)
OUTPUT_DIR=/tmp/out node main.ts   # local smoke test
```

## Layout

- `main.ts` — entrypoint: compose, validate, write.
- `src/ooo.ts` — the reply assembler: beats, stitching, length fit, gate validation.
