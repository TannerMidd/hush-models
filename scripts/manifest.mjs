// Writes dist/manifest.json: the size and SHA-256 of each model file in dist/, which Pi Pocket's Hush checks before
// it uses one. Usage: node scripts/manifest.mjs <version>
import { createHash } from "node:crypto";
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FILES = [
    "encoder_model_quantized.onnx",
    "decoder_model_merged_quantized.onnx",
    "tokenizer.json",
    "silero_vad.onnx",
];
const version = process.argv[2];

if (!/^\d+\.\d+\.\d+$/.test(version ?? "")) {
    throw new Error("Usage: node scripts/manifest.mjs <version>, such as 0.2.0");
}

const dist = join(import.meta.dirname, "..", "dist");
const files = Object.fromEntries(
    FILES.map((name) => {
        const path = join(dist, name);

        return [
            name,
            {
                bytes: statSync(path).size,
                sha256: createHash("sha256").update(readFileSync(path)).digest("hex"),
            },
        ];
    }),
);
const manifest = {
    schemaVersion: 1,
    name: "hush-models",
    version,
    model: "moonshine-base-int8",
    vad: "silero-vad",
    files,
};
const text = `${JSON.stringify(manifest, null, 2)}\n`;

writeFileSync(join(dist, "manifest.json"), text);
console.log(
    `manifest.json: ${Buffer.byteLength(text)} bytes, sha256 ${createHash("sha256").update(text).digest("hex")}`,
);
