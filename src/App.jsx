import { useState, useRef } from "react";
import "./App.css"; // Ensure styles are imported

export default function App() {
  const [audioName, setAudioName] = useState("");
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileRef = useRef(null);

  function onPickFile(e) {
    const file = e.target.files?.[0];
    if (file) {
      setAudioName(file.name);
      setPreviewUrl(URL.createObjectURL(file));
    }
  }

  return (
    <main style={{
      minHeight: "100vh", display: "grid", placeItems: "center",
      background: "#0b1220", color: "#e6edf3", padding: 24
    }}>
      <div className="card-container" style={{
        width: "min(720px, 92vw)", background: "#111a2b",
        borderRadius: 16, padding: 24, boxShadow: "0 6px 24px rgba(0,0,0,.3)"
      }}>
        <h1 style={{ marginTop: 0 }}>Voice Journal</h1>
        <p style={{ opacity: .8 }}>Week 1 demo — static React site hosted on S3.</p>

        <button onClick={() => fileRef.current?.click()} className="custom-btn">
          Choose audio file
        </button>
        <input ref={fileRef} type="file" accept="audio/*" onChange={onPickFile} style={{ display: "none" }} />

        {audioName && (
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 14, opacity: .85 }}>Selected: {audioName}</div>
            {previewUrl && (
              <audio src={previewUrl} controls style={{ marginTop: 8, width: "100%" }} />
            )}
          </div>
        )}

        <hr style={{ margin: "24px 0", borderColor: "#23314e" }} />
        <p style={{ fontSize: 14, opacity: .75 }}>
          Next weeks: upload to S3 via a presigned URL, then trigger analysis.
        </p>
      </div>
    </main>
  );
}
