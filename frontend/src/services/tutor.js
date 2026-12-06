const API = "http://localhost:4000/api/ai";

// Sends one chat turn to the backend, which checks the sign-in and passes it to the AI tutor.
export async function askTutor({ message, history, lessonId, research }) {
  const token = localStorage.getItem("chemIQ_token");

  let res;
  try {
    res = await fetch(`${API}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({ message, history, lessonId, research }),
    });
  } catch {
    throw new Error("Could not reach the server. Please check that it is running.");
  }

  const data = await res.json().catch(() => ({}));

  if (res.status === 401) throw new Error("Please sign in again to use the AI tutor.");
  if (!res.ok) throw new Error(data.message || "The AI tutor could not answer. Please try again.");

  return data;
}
