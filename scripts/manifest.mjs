// Writes dist/manifest.json: the size and SHA-256 of each model file in dist/, which Pi Pocket's Hush checks before
// it uses one. Usage: node scripts/manifest.mjs <version> [lite|accurate]
// lite (the default): Moonshine Base, Hush's default tier. accurate: NVIDIA Parakeet TDT 0.6B v2, INT4, the opt-in tier.
import { createHash } from "node:crypto";
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TIERS = {
    lite: {
        model: "moonshine-base-int8",
        extra: { preoptimized: true, slimGraph: true, optLevel: "extended" },
        files: [
            "encoder_model_quantized.onnx",
            "decoder_model_merged_quantized.onnx",
            "vocab.json",
            "silero_vad.onnx",
        ],
    },
    accurate: {
        model: "parakeet-tdt-0.6b-v2-int4",
        extra: {
            tier: "accurate",
            arch: "nemo-tdt",
            featuresSize: 128,
            preoptimized: true,
            optLevel: "extended",
            licence: "CC-BY-4.0",
        },
        files: [
            "encoder-model.int4.onnx",
            "decoder_joint-model.int8.onnx",
            "vocab.txt",
            "silero_vad.onnx",
        ],
    },
};
const [version, tierName = "lite"] = process.argv.slice(2);
const tier = TIERS[tierName];

if (!/^\d+\.\d+\.\d+$/.test(version ?? "") || tier === undefined) {
    throw new Error("Usage: node scripts/manifest.mjs <version> [lite|accurate], such as 1.0.0 accurate");
}

const dist = join(import.meta.dirname, "..", "dist");
const files = Object.fromEntries(
    tier.files.map((name) => {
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
    model: tier.model,
    vad: "silero-vad",
    ...tier.extra,
    files,
};
const text = `${JSON.stringify(manifest, null, 2)}\n`;

writeFileSync(join(dist, "manifest.json"), text);
console.log(
    `manifest.json: ${Buffer.byteLength(text)} bytes, sha256 ${createHash("sha256").update(text).digest("hex")}`,
);
