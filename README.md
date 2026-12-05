# hush-models

The model files that [Pi Pocket](https://github.com/TannerMidd/pi-pocket)'s **Hush** module downloads when the owner taps **Set up**. Hush recognises dictation on the Pi Pocket server, on the CPU, with ONNX Runtime. No audio leaves the server.

The files are in this repository's [releases](https://github.com/TannerMidd/hush-models/releases), not in git. GitHub is only a transport: Pi Pocket pins the size and SHA-256 of `manifest.json`, and `manifest.json` gives the size and SHA-256 of each other file. Pi Pocket refuses a file that does not match.

## Release accurate-v1.0.0 (Hush's Accurate tier)

| File | What it is | Source | Licence |
| --- | --- | --- | --- |
| `encoder-model.int4.onnx` | Parakeet TDT 0.6B v2, FastConformer encoder, 4-bit weights | [nvidia/parakeet-tdt-0.6b-v2](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v2), as exported to ONNX at [istupakov/parakeet-tdt-0.6b-v2-onnx](https://huggingface.co/istupakov/parakeet-tdt-0.6b-v2-onnx), then quantized for Pi Pocket ([NOTICE](NOTICE) says how) | CC-BY-4.0 |
| `decoder_joint-model.int8.onnx` | Parakeet TDT 0.6B v2, prediction network and joint, int8 | the same export, pre-optimized | CC-BY-4.0 |
| `vocab.txt` | Parakeet TDT 0.6B v2, its 1,024 SentencePiece pieces and the blank | the same export | CC-BY-4.0 |
| `silero_vad.onnx` | Silero VAD, the voice detector that finds where a phrase ends | the same file as in v0.3.1 | MIT |
| `manifest.json` | The size and SHA-256 of each file above, `arch: "nemo-tdt"`, and `featuresSize: 128` | made by `scripts/manifest.mjs <version> accurate` | |

About 344 MB in all. Pi Pocket 0.33.0 and later download it when the owner chooses Hush's **Accurate** tier.

## Release v0.2.0

| File | What it is | Source | Licence |
| --- | --- | --- | --- |
| `encoder_model_quantized.onnx` | Moonshine Base, encoder, int8 | [onnx-community/moonshine-base-ONNX](https://huggingface.co/onnx-community/moonshine-base-ONNX) at `b1e9b6aae3c3c7298f10c3798393fdf38e8fbbad` | MIT |
| `decoder_model_merged_quantized.onnx` | Moonshine Base, merged KV-cache decoder, int8 | the same | MIT |
| `tokenizer.json` | Moonshine Base, tokenizer | the same | MIT |
| `silero_vad.onnx` | Silero VAD, the voice detector that finds where a phrase ends | [k2-fsa/sherpa-onnx release `asr-models`](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models), from [snakers4/silero-vad](https://github.com/snakers4/silero-vad) | MIT |
| `manifest.json` | The size and SHA-256 of each file above | made by `scripts/manifest.mjs` | |

The files are unchanged copies (~67 MB total). Useful Sensors trained [Moonshine Base](https://huggingface.co/UsefulSensors/moonshine-base) (English, native punctuation and capitalization); `onnx-community` exported it to ONNX and quantised it to int8. [NOTICE](NOTICE) has the attributions the licences require.

## Release v0.1.0

| File | What it is | Source | Licence |
| --- | --- | --- | --- |
| `encoder.int8.onnx` | Parakeet TDT 0.6B v3, encoder, int8 | [csukuangfj/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8](https://huggingface.co/csukuangfj/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8) at `ed5d745623472f97cfc2e6c2916ee248798fc5a8` | CC-BY-4.0 |
| `decoder.int8.onnx` | Parakeet TDT 0.6B v3, decoder, int8 | the same | CC-BY-4.0 |
| `joiner.int8.onnx` | Parakeet TDT 0.6B v3, joiner, int8 | the same | CC-BY-4.0 |
| `tokens.txt` | Parakeet TDT 0.6B v3, its tokens | the same | CC-BY-4.0 |
| `silero_vad.onnx` | Silero VAD, the voice detector that finds where a phrase ends | [k2-fsa/sherpa-onnx release `asr-models`](https://github.com/k2-fsa/sherpa-onnx/releases/tag/asr-models), from [snakers4/silero-vad](https://github.com/snakers4/silero-vad) | MIT |
| `manifest.json` | The size and SHA-256 of each file above | made by `scripts/manifest.mjs` | |

## Make a release

1. Put the files in `dist/` (it is not in git).
2. `node scripts/manifest.mjs <version> [lite|accurate]`. It writes `dist/manifest.json` and prints its size and SHA-256.
3. `gh release create v<version> dist/*` with notes that name the sources.
4. In Pi Pocket, set the tier's release URL and pinned manifest (version, bytes, SHA-256) in `TIERS` in `src/server/extensions/hush.ts` to the new values.

Each asset must be smaller than 2 GB, GitHub's limit.

## Licence

The scripts and text of this repository: MIT ([LICENSE](LICENSE)). The model files keep their own licences: see [NOTICE](NOTICE).
