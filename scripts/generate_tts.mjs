#!/usr/bin/env node
/**
 * Offline Studio Mindfulness Cue Generator (Gemini 3.8 Flash TTS)
 * Usage: GEMINI_API_KEY=... node scripts/generate_tts.mjs
 *
 * Generates ultra-restrained, 90%-silence-compatible mindfulness short cues
 * (never used during Just Sit; only triggered at key anchors in Light Mindfulness).
 */
import fs from "node:fs";
import path from "node:path";

const API_KEY = process.env.GEMINI_API_KEY;
const API_BASE = (process.env.GEMINI_API_BASE || "https://generativelanguage.googleapis.com").replace(/\/$/, "");
const MODEL = process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-tts";
const OUT_DIR = path.resolve("./web/media/cues");

const CUES = [
  {
    id: "step1_relax_zh",
    style: "Speak in a calm, grounded, unhurried low voice, without theatrical meditation clichés:",
    text: "先不用急着闭眼。让视线虚虚地落在这盏微光上……光亮起时吸气，光暗下时，让双肩顺着呼气往椅背上沉。"
  },
  {
    id: "step2_inward_zh",
    style: "Speak softly, slowly, leaving space between phrases:",
    text: "现在，你可以半垂着眼帘看这团暖意，也可以顺势轻轻合上眼……吸气时把微暖收进胸口，呼气时感觉身体稳稳落在长椅上。"
  },
  {
    id: "step3_recall_1_zh",
    style: "Speak gently and non-judgmentally, very brief:",
    text: "如果念头飘远了，没关系……听一听此刻的自然声，把注意力带回呼吸里。"
  },
  {
    id: "step3_recall_2_zh",
    style: "Speak gently and softly, very brief:",
    text: "留意一下眉心和咬肌，如果有紧绷，随下一次光暗松开它。"
  }
];

async function main() {
  if (!API_KEY) {
    console.error("Missing GEMINI_API_KEY environment variable.");
    process.exit(1);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const cue of CUES) {
    const res = await fetch(`${API_BASE}/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${cue.style}\n${cue.text}` }] }],
        generationConfig: {
          responseModalities: ["AUDIO"],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } }
        }
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
    const json = await res.json();
    const b64 = json?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!b64) throw new Error(`No audio data returned for ${cue.id}`);
    const outPath = path.join(OUT_DIR, `${cue.id}.wav`);
    fs.writeFileSync(outPath, Buffer.from(b64, "base64"));
    console.log("Saved:", outPath);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
