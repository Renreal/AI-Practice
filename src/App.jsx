import { useState } from "react";
import "./App.css";
import { IoMdCloseCircle } from "react-icons/io";
import { analyzeJobDescription } from "./services/api";
import Bot from "./components/bot";
import { Link } from "react-router-dom";

function App() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (!input.trim()) return;

    setLoading(true);
    setResponse(null);
    setError(null);

    try {
      const data = await analyzeJobDescription(input);
      setResponse(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch API.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="container">
        <div>
          <span>
            <Link to="/FileUploadTest">
            <Bot />
            </Link>
            
          </span>
          <h2 className="text-3xl font-bold">Job Description Analyzer</h2>
          <h4>Powered by openRouter</h4>
        </div>

        <textarea
          placeholder="Paste job description here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          className="analyze-button"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>

        {error && <p className="error">{error}</p>}

        {response && (
          <div className="modalOverlay" onClick={() => setResponse(null)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <button className="closeBtn" onClick={() => setResponse(null)}>
                <IoMdCloseCircle />
              </button>

              <h3>Analysis Result</h3>

              <p>
                <strong>Company:</strong> {response.company}
              </p>
              <p>
                <strong>Job Title:</strong> {response.job_title}
              </p>
              <p>
                <strong>Description:</strong> {response.short_description}
              </p>
              <p>
                <strong>Location:</strong> {response.location}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
