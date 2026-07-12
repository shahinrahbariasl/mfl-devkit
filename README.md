# MFL DevKit

**A fast, private, in-browser developer toolkit — zero backend, nothing ever leaves your device.**

🔗 **Live:** [mfl-devkit.vercel.app](https://mfl-devkit.vercel.app) · Part of the [MFL Tools](https://mfl-tools.vercel.app) suite.

Most online dev utilities send your data to a server. DevKit runs **100% client-side** — every transform happens in your browser, so you can safely paste production JSON, JWTs, and queries. It also works offline.

## Tools

| Tool | What it does |
|------|--------------|
| **JSON & Types** | Format, minify, and validate JSON — then generate **Go structs** (with `json:` tags + type inference), **TypeScript interfaces**, or **YAML** from any payload. |
| **JWT Decoder** | Decode a JWT's header & payload locally, with `exp`/`iat` in human-readable time and an expiry warning. (Decode only — no signature verification.) |
| **Regex Tester** | Live match highlighting and capture-group inspection as you type, using the browser's own regex engine. |
| **cURL → Code** | Paste a `curl` command and get clean **JS fetch**, **Python `requests`**, or **Go `net/http`** client code. |
| **Encoders** | Base64, URL encode/decode, UUID v4, SHA-256 (Web Crypto), and Unix-timestamp ↔ date conversion. |

## Why it's built this way

- **Privacy by architecture** — there is no API, no analytics on your input, no upload. The whole app is a single static `index.html`.
- **Zero infrastructure cost** — pure client-side, deployed as static files on Vercel.
- **No build step** — vanilla HTML/CSS/JS, no framework, no dependencies. Fast to load, easy to audit.
- **Accessible & responsive** — dark UI, `prefers-reduced-motion` aware, works on mobile.

## Tech

Vanilla JavaScript (no framework, no build), the Web Crypto API for hashing, and the browser's native JSON/RegExp engines. Type generation (JSON → Go/TypeScript) is a small recursive type-inference walker written from scratch.

## Part of MFL Tools

DevKit is one of a suite of tools I design and build:

- **[Melodic](https://melodic-studio.vercel.app)** — AI music-video studio
- **[MFL Melody](https://mfl-melody.vercel.app)** — melody/MIDI generator
- **[MFL AI DevTools](https://mfl-ai-devtools.vercel.app)** — AI commit/PR writer, SQL explainer, release notes
- **[MFL Tools hub](https://mfl-tools.vercel.app)** — the whole suite

Built by [Shahin Rahbariasl (MFL)](https://shahinrahbariasl.github.io).

## License

MIT
