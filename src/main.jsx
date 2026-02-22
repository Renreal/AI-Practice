import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import FileUploadTest from "./pages/FileUploadTest";


ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/FileUploadTest" element={<FileUploadTest />} />
    </Routes>
  </BrowserRouter>
);