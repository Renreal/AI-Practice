import React, { useState, useRef } from "react";
import { uploadFiles, queryRAG } from "../services/api";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

export default function FileUploadRAG() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState(null);
  const [loadingUpload, setLoadingUpload] = useState(false);
  const [loadingQuery, setLoadingQuery] = useState(false);
  const [error, setError] = useState(null);

  const fileInputRef = useRef(null);

  // Handle file selection
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError(null);
  };

  // Handle file upload
  const handleUpload = async () => {
    if (!file) {
      return Swal.fire("Oops!", "Please select a file first!", "warning");
    }

    setLoadingUpload(true);
    setError(null);

    try {
      await uploadFiles(file);

      Swal.fire({
        icon: "success",
        title: "Upload Successful",
        text: `File "${file.name}" uploaded successfully!`,
        timer: 2500,
        showConfirmButton: false,
        toast: true,
        position: "top-right",
      });

      setFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      setError(err.message);
      Swal.fire({
        icon: "error",
        title: "Upload Failed",
        text: err.message,
      });
    } finally {
      setLoadingUpload(false);
    }
  };

  // Handle RAG query
  const handleQuery = async () => {
    if (!question.trim()) {
      return Swal.fire("Oops!", "Please type a question!", "warning");
    }

    setLoadingQuery(true);
    setError(null);

    try {
      const data = await queryRAG(question, 3);
      setAnswer(data);
    } catch (err) {
      setError(err.message);
      Swal.fire({
        icon: "error",
        title: "Query Failed",
        text: err.message,
      });
    } finally {
      setLoadingQuery(false);
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-xl mx-auto">
      <h1 className="text-xl font-semibold">RAG File Upload & Query</h1>

      {/* Question Input */}
      <div className="space-y-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question about the uploaded file"
          className="border p-2 rounded w-full"
        />
      </div>

      {/* File + Buttons */}
      <div className="flex flex-col gap-3">
        <input
          type="file"
          accept=".pdf,.txt"
          onChange={handleFileChange}
          ref={fileInputRef}
          className="block text-sm text-slate-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-violet-50 file:text-violet-700
            hover:file:bg-violet-100"
        />

        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleUpload}
            disabled={loadingUpload}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loadingUpload ? "Uploading..." : "Upload File"}
          </button>

          <button
            type="button"
            onClick={handleQuery}
            disabled={loadingQuery}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
          >
            {loadingQuery ? "Fetching Answer..." : "Ask Question"}
          </button>
        </div>
      </div>

      {/* Answer */}
      {answer && (
        <div className="mt-4 p-4 bg-gray-100 rounded border">
          <h2 className="font-semibold mb-2">Answer:</h2>
          <pre className="whitespace-pre-wrap text-sm">
            {JSON.stringify(answer, null, 2)}
          </pre>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-4 p-2 bg-red-100 rounded text-red-700">
          {error}
        </div>
      )}
    </div>
  );
}