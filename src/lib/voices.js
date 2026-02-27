// Central voice registry for Orkio (Admin + App must stay consistent)
// id: the value sent to the realtime API
export const ORKIO_VOICES = [
  { id: "nova", label: "Nova (feminina)" },
  { id: "alloy", label: "Alloy (neutra)" },
  { id: "echo", label: "Echo (masculina)" },
  { id: "fable", label: "Fable (britânica)" },
  { id: "onyx", label: "Onyx (grave)" },
  { id: "shimmer", label: "Shimmer (suave)" },
];

export const ORKIO_VOICE_IDS = new Set(ORKIO_VOICES.map(v => v.id));

export function coerceVoiceId(value, fallback = "nova") {
  const v = (value || "").toString().trim();
  return ORKIO_VOICE_IDS.has(v) ? v : fallback;
}
