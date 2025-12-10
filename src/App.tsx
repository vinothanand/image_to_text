import React, { useState } from "react";
import Tesseract from "tesseract.js";

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [progress, setProgress] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(URL.createObjectURL(file));
      setText("");
    }
  };

  const handleExtractText = async () => {
    if (!image) return;
    setLoading(true);
    setProgress(0);

    const result = await Tesseract.recognize(image, "tam+eng", {
      logger: (m) => {
        if (m.status === "recognizing text") {
          setProgress(Math.round(m.progress * 100));
        }
      },
    });

    setText(result.data.text);
    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", padding: "40px", fontFamily: "Arial" }}>
      <h1>🖼️ Image to Text Converter (Offline)</h1>

      <input type="file" accept="image/*" onChange={handleImageUpload} />
      <br />
      {image && (
        <div style={{ margin: "20px" }}>
          <img
            src={image}
            alt="Uploaded"
            style={{ maxWidth: "300px", borderRadius: "10px" }}
          />
        </div>
      )}

      <button
        onClick={handleExtractText}
        disabled={!image || loading}
        style={{
          padding: "10px 20px",
          borderRadius: "8px",
          border: "none",
          background: "#007bff",
          color: "white",
          cursor: "pointer",
        }}
      >
        {loading ? `Extracting... (${progress}%)` : "Extract Text"}
      </button>

      {text && (
        <div style={{ marginTop: "30px" }}>
          <h3>📄 Extracted Text:</h3>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={10}
            cols={60}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              resize: "none",
            }}
          />
        </div>
      )}
    </div>
  );
};

export default App;
