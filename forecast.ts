// The single judged line: a deadpan weather forecast for a city that does not exist.
// "Scattered" works twice: a precipitation word and a description of the apologies.
// The harbour detail makes the invented place feel real; the tone stays broadcast-plain.
export const LINE =
  "Fogmire: overcast, a 40 percent chance of rain, and scattered small apologies drifting in off the harbour by late afternoon.";

// The gate accepts 1 to 160 characters of non-whitespace UTF-8 text, no newlines.
export function checkLine(text: string): string | null {
  const count = [...text].length;
  if (count < 1 || count > 160) {
    return "entry must be 1 to 160 characters, got " + count;
  }
  if (!text.trim()) {
    return "entry must not be only whitespace";
  }
  if (/[\u0000-\u001f\u007f\u2028\u2029]/.test(text)) {
    return "entry must be one line with no control characters";
  }
  return null;
}
