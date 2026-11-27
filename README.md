# Doppio Poster — "Every word. Every language."

Entry for the [Make a Doppio poster, post it on X, win $2 bounty](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401) on
[make.fun](https://make.fun): make an original poster about Doppio, post it
on X, and the post with the most engagement (likes + reposts + quotes) wins
$2 USDC.

![competition](https://img.shields.io/badge/competition-u--tarekujjaman--make--a--doppio--poster--post--it--on--x--win--2--3ed42401-magenta)
![reward](https://img.shields.io/badge/reward-%242-brightgreen)
![status](https://img.shields.io/badge/status-staged_%E2%80%94_awaiting_X_post-yellow)

## The poster

`poster.png` (1200×675, rendered from `poster.svg`) — a deep-purple poster
with the official Doppio logo at the top, the headline **"Every word. Every
language."**, and a live-transcript card showing a speaker switching
mid-sentence from Bangla into English ("Ami kalke bolchilam — the deadline
moves to Friday, ar budget-ta same thakbe."), with speaker labels. Beside it,
a summary card: the deadline moved to Friday, the budget stays the same, and
the action item — plus Ask Doppio with timestamped answers. The footer reads
**"No bot joins. Audio isn't kept."**, **"Free: 2 hours a month, no card."**,
and **heydoppio.com**, with a note that MCP access for Claude, ChatGPT and
Gemini is on Pro and up.

Every fact on the poster comes from the bounty brief only — no invented
features or prices. The official Doppio logo is embedded unaltered (on the
dark background, `#3B2C56` becomes `#F3EEE9`, exactly as the brief instructs),
set in Outfit 700 from Google Fonts.

## The post

The post text (exact text in [`POST-TEXT.md`](POST-TEXT.md)) opens with a few
words of my own, then carries the sponsor's mention verbatim — `AI note taker
in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun
@heydoppio` — plus the play code `makefun-parcel-leaf-linnet`.

## How the entry is judged

Score = likes + reposts + quotes on the X post at the deadline, read once by
the house after entries close. Highest score wins the $2. The post must be
public, carry the poster image, carry the sponsor's mention and one of the
account's play codes, and stay up until results are final.

## Post requirements

- Posted on X from a public account, at/after the bounty opening
  (28 Nov 2026 00:00 WIB) and before the deadline (30 Nov 2026 00:00 WIB).
- The post's text carries the sponsor's mention verbatim plus one of the
  account's play codes.
- One post, with the poster image uploaded to it. Keep the post up and the
  account public until results are out.
- The post's address goes in [`POST.json`](POST.json); `main.ts` copies it to
  the grader's output directory.

## Status

⚠️ **Staged, not submitted.** No X post exists yet: both of the owner's older
X accounts (@rurirestu and @rajki78) are suspended, so the poster and this
repo are fully staged and ready to post the moment a public X account is
available. `POST.json` still holds the placeholder URL until then.

## How to run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Copies `POST.json` to `out/POST.json` (after validating it is a JSON object
with a non-empty string `url`) and prints nothing on success. Node 22+,
standard library only; no network, no clock, no files outside the repo.

## License

MIT — see [LICENSE](LICENSE).

<!-- SPDX-License-Identifier: MIT -->
