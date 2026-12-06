const API = "http://localhost:4000/api/ai";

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

export const makeQuiz = (lessonId, avoid) => post("/quiz", { lessonId, avoid }, "Could not make a quiz. Please try again.");
