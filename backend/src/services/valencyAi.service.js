// Calls the Valency AI service (a separate Python app). Only this server talks to it; the browser never does.
// An error whose message is safe to show the student, with the HTTP status to send.
class AiError extends Error {
  constructor(message, status = 502) {
    super(message);
    this.name = "AiError";
    this.status = status;
  }
}

// Research mode reads outside sources first, so it can take a while.
const TIMEOUT_MS = 60000;

const isAnswer = (data) => typeof data.answer === "string";

// `isValid` checks that the reply has the shape this route expects.
async function askValencyAi(path, body, isValid = isAnswer) {
  const base = process.env.VALENCY_AI_URL || "http://127.0.0.1:8000";
  const key = process.env.VALENCY_AI_KEY;

  let res;
  try {
    res = await fetch(`${base}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(key ? { "X-Valency-Key": key } : {}) },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (err) {
    if (err.name === "TimeoutError") throw new AiError("The AI tutor took too long to answer.", 504);
    console.error(`Could not connect to Valency AI at ${base}`);
    throw new AiError("The AI tutor is not available right now.", 503);
  }

  const data = await res.json().catch(() => null);

  // The AI service is over its own limit or Gemini's quota. Tell the student to wait, not that something broke.
  if (res.status === 503 && data && data.detail && data.detail.code === "busy") {
    console.warn(`Valency AI is busy (retry after ${data.detail.retry_after}s)`);
    throw new AiError("The AI tutor is very busy right now. Please try again in a minute.", 503);
  }

  if (!res.ok || !data || !isValid(data)) {
    // The reason is logged here and not forwarded: it can name settings or internal services.
    console.error(`Valency AI answered HTTP ${res.status}: ${String(data && JSON.stringify(data.detail)).slice(0, 300)}`);
    throw new AiError("The AI tutor could not answer. Please try again.", 502);
  }

  return data;
}

module.exports = { askValencyAi, AiError };
