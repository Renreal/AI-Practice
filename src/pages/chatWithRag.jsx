// src/components/FileUploader.jsx
import React, { useState } from "react";
import { uploadFiles } from "../services/api";

function chatWithRag() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleUpload = async () => {
    if (!file) return alert("Please select a file!");

    try {
      setLoading(true);
      const data = await uploadFiles(file); // call the service
      setResponse(data);
    } catch (err) {
      console.error(err);
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* <Field>
        <FieldLabel htmlFor="picture">Picture</FieldLabel>
        <Input  type="file" onChange={handleFileChange} />
        <FieldDescription>Select a picture to upload.</FieldDescription>
      </Field> */}

      <button onClick={handleUpload} className="uploadBtn" disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>

      {response && (
        <div className="responseBox">
          <pre>{JSON.stringify(response, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default chatWithRag;
