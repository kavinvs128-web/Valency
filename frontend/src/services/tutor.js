import { API_URL } from "./config";

const API = `${API_URL}/api/ai`;

// The backend checks the sign-in and passes the request to the AI tutor.
async function post(path, body, failed) {
  const token = localStorage.getItem("chemIQ_token");

  let res;
  try {
    res = await fetch(`${API}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Could not reach the server. Please check that it is running.");
  }

  const data = await res.json().catch(() => ({}));

  if (res.status === 401) throw new Error("Please sign in again to use the AI tutor.");
  if (!res.ok) throw new Error(data.message || failed);

  return data;
}

export const askTutor = (turn) => post("/chat", turn, "The AI tutor could not answer. Please try again.");

export const makeQuiz = (lessonId, avoid, focus = false) =>
  post("/quiz", { lessonId, avoid, focus }, "Could not make a quiz. Please try again.");

// How the student has done in one lesson. Nothing here is essential, so callers may ignore a failure.
export async function getFocus(lessonId) {
  const token = localStorage.getItem("chemIQ_token");
  const res = await fetch(`${API}/focus?lessonId=${encodeURIComponent(lessonId)}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) throw new Error("Could not load your progress.");
  return res.json();
}
