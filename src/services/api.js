const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function analyzeJobDescription(text) {
  if (!text || !text.trim()) {
    throw new Error("Input text is required");
  }

  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    throw new Error("Server error");
  }

  return await response.json();
}


export async function uploadFiles(file) {
  if (!file) throw new Error("No file provided");

  const formData = new FormData();
  formData.append("files", file);

  const res = await fetch(`${API_BASE_URL}/full-RAG/upload_files/`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Upload failed");
  }

  return await res.json();
}


export async function queryRAG(question, top_k = 3) {
  if (!question) throw new Error("Question is required");

  const params = new URLSearchParams({ question, top_k });
  const url = `${API_BASE_URL}/full-RAG/query/?${params.toString()}`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`Query failed: ${res.status}`);
  }

  const data = await res.json();
  return data.answer;
}