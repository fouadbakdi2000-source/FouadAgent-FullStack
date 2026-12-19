# Speech: transcription and synthesis

This Whisper-compatible surface uses [shared platform authentication](service-api.md#calling-the-platform-api-surface).

## Endpoint

`POST $MANUS_API_URL/v1/audio/transcriptions`, multipart form data.

| Field | Contract |
| --- | --- |
| `file` | Audio bytes; supported formats are webm, mp3, wav, ogg, m4a, mp4 |
| `model` | Required: `whisper-1` or `scribe_v2`; they differ as described in [Models](#models) |
| `response_format` | The endpoint selects `verbose_json`, including when this field is omitted |
| `prompt` | `whisper-1` only: optional context hint, including domain vocabulary or language context |
| `language` | `scribe_v2` only: optional language code such as `en` or `zh`; omitted selects automatic detection |

## Models

| | `whisper-1` | `scribe_v2` |
| --- | --- | --- |
| Response fields | `task`, `language`, `duration`, `text`, `segments` | The same fields plus `words` |
| `language` value | Language name, such as `chinese` | ISO 639-3 code, such as `zho` or `eng` |
| Segment fields | `id`, `start`, `end`, `text`, and confidence metadata `avg_logprob`, `no_speech_prob`, `compression_ratio` | `id`, `start`, `end`, `text` only |
| Word timestamps | Only when the request adds `timestamp_granularities[]=word`; `segments` is then omitted unless `timestamp_granularities[]=segment` is also sent | Always: `words[]` entries of `word`, `start`, `end`; punctuation can be a separate entry, and spacing is not included |

`text` is the full transcription in both. `scribe_v2` text and segment text can also contain bracketed audio-event annotations such as `(laughter)` or `[笑]`; strip them when only spoken words are wanted. Omitting `response_format` does not select a text-only response.

Choose `scribe_v2` for long recordings, files up to 100 MiB or word-level timing, and keep `whisper-1` where existing code reads its segment confidence fields. Code that compares `language` must match the selected model's form.

`scribe_v2` cuts segments at pauses and at a maximum segment length, so a boundary can fall inside a sentence. For sentence-level captions, group `words` by punctuation instead of treating each segment as a sentence, and add spaces between words only for languages written with them.

## Capture, persistence and errors

When the speaker's language is known, pass it as `language` to `scribe_v2`, or say it explicitly in `prompt` for `whisper-1` and add relevant domain vocabulary as a context hint. For example: “Transcribe the user's voice to text; the working language is <language>.”

Capture audio in the browser, validate upload size, and send it to a trusted application server or durable storage. The server sends the audio bytes to the transcription endpoint as multipart data and returns the result. When later application behavior needs the transcript or timestamps, persist `text` and `segments` (and `words` when used) in the database.

Show upload-size and unsupported-format errors to the user. `scribe_v2` returns 413 for a file over 100 MiB and 400 for bytes it cannot decode as audio. Retry only transient service failures; a permanently invalid recording should not trigger a retry loop.

The template's `_core` voice helper is one `whisper-1` client, not the endpoint contract: the 16 MB limit and Whisper response type are the helper's own. Choose the model from this page first; a `scribe_v2` call needs its own request and response type.

## Text-to-speech for runtime dialogue

Before adding a backend or changing publication mode for TTS, check project availability
from the trusted development environment using its existing `MANUS_API_URL` / `MANUS_API_KEY`
([environment loading](service-api.md#runtime-credentials-and-scope)); never print the key.
`GET $MANUS_API_URL/v1/audio/voices` with the shared Bearer credential returns
`enabled`, `voices`, `voice_profiles`, `default_voice`, and `max_text_characters`. Each
`voice_profiles` entry has `name`, `gender` (`female` or `male`), and a one-word
timbre `description`. A missing route or
`enabled: false` means unavailable: keep text dialogue and do not add a backend solely for TTS.
Enablement requires platform rollout; there is no project self-service switch.
The transcription endpoint above does not synthesize speech.

### Choose voices

Use only names returned in `voices`; other names are rejected. Do not take voices from the
`tts-prompter` skill or Agent-time `generate_speech`: their catalogs and library voice IDs do not
apply to runtime requests.
Give each speaking character one fixed voice from `voice_profiles` that matches the character's
gender and timbre, and give different characters different voices. When several characters share
a gender, choose voices with contrasting descriptions. Do not use `style` to tell characters apart
or to change age.

### Create and retrieve speech

`POST $MANUS_API_URL/v1/audio/speech/tasks` uses JSON and a required
`Idempotency-Key` header (1–128 ASCII letters, digits, `.`, `_`, `:`, `-`).
Persist one key for each dialogue line and its exact voice/text/style request; reuse that
key after a timeout or lost response. A changed body with the same key returns 409.
Use [Database](database.md) for durable line/key/task associations and
[Authentication](authentication.md) for player/session ownership.

```json
{"text":"欢迎回来，我一直在等你。","voice":"Kore","language":"zh-CN","style":"warm, unhurried"}
```

`text` accepts 1–500 Unicode characters, `voice` must be in the returned catalog,
`language` is a BCP-47 tag, and optional `style` accepts up to 200 Unicode characters.
Style controls delivery only, such as pace, tone and emotion, and is not spoken. It does not
change the speaker's age, gender or timbre. The service selects the Gemini model;
clients cannot override the provider, model, project owner, callback, or billing identity.
This is single-speaker generated WAV audio, not streaming speech or voice cloning.

The 202 response contains `id` and `status`. Poll
`GET $MANUS_API_URL/v1/audio/speech/tasks/<id>` from the server with backoff:

| Status | Application behavior |
| --- | --- |
| `pending` | Wait for generation; keep the written dialogue visible |
| `succeeded` | Fetch `audio_path` from the same API base using the server credential |
| `failed` | Keep text and offer an explicit user retry with a new key |
| `unknown` | Stop automatic creation/retry; preserve the task ID for platform reconciliation |

Task responses use `Cache-Control: private, no-store`. `audio_path` is an authenticated
relative path, not a public URL. Append it to `MANUS_API_URL` with its trailing slash removed;
preserve any base path prefix. The application backend streams those bytes through its own
player-authorized endpoint. Keep `MANUS_API_KEY` off browsers and game exports; the browser key
is not accepted here. Enforce application player/session ownership when mapping a dialogue line
to a speech task, since the platform credential identifies the whole project.

A 402 requires resolving the owner's Webdev AI usage balance. On 429, keep text dialogue
playable and follow `Retry-After` before retrying. A 503 can mean rollout is disabled
or a dependency is unavailable. Retry transport failures
with the **same** key and unchanged request; never mint a fresh key merely because the result
was lost or generation is taking time. Polling and replaying a saved result do not create new
speech. Usage draws from the same owner Webdev AI usage balance as runtime LLM calls,
separate from Agent task credits.

### Generation access and limits

Authorize creation as well as audio reads. Accept a dialogue-line ID from the player,
then load that player/session's server-generated, saved text and server-selected voice/style;
do not expose a paid proxy accepting arbitrary client text or voice. Apply per-player/session
creation limits and reuse saved tasks for identical text/voice/language/style within the same
authorized scope. Public fixed lines may share results; private dialogue must retain ownership.

The platform also limits new admissions across **all projects of the owner**: ten per
60-second window and 200 per 24-hour window, each starting at the first admission. These
are shared ceilings, not reserved per-player capacity. Cache/replay existing tasks and keep
text-only play available when multiple players exhaust the shared allowance.

### LLM dialogue and playback

Display the LLM's completed line first, then request its audio. Keep a stable character-to-voice
mapping in the game. For streamed LLM output, wait until the chosen line is complete; do not
synthesize each growing partial string. Ordinary HTTP or text SSE is sufficient for this flow.

Start playback only when browser user-gesture rules allow it. Provide mute, skip and replay;
skip stops playback/polling and discards late results for the old line, but does not cancel
upstream generation or its cost. Never block story progression on TTS, and retain text when
audio, budget or network access fails. Reuse the saved task/audio on replay.

Verify a short line using the actual project service in Preview and after publication, including
muted/skipped/late audio, insufficient usage, reload with the same idempotency key, and another
player's denied access. Static-only games need a project backend to protect credentials.
Godot backend publication follows [Game backend](game-backend.md); Three.js follows the normal
Web backend deployment flow. Do not add voice generation unless the requested game needs it.
