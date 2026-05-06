import { useState } from "react";
import axios from "axios";

export default function App() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const uploadFile = async () => {
    if (!file) return alert("Select a file");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://127.0.0.1:8000/upload", formData);
      console.log(res.data);
      alert("Upload successful!");
    } catch (err) {
      console.log(err);
      alert("Upload failed");
    }
  };

  const askQuestion = async () => {
    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/ask",
        null,
        { params: { query: question } }
      );
      setAnswer(res.data.answer);
    } catch (err) {
      console.log(err);
      alert("Error getting answer");
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>AI QnA App 🚀</h1>

      <hr />

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={uploadFile}>Upload</button>

      <br /><br />

      <input
        type="text"
        placeholder="Ask question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <button onClick={askQuestion}>Ask</button>

      <hr />

      <h3>Answer:</h3>
      <p>{answer}</p>
    </div>
  );
}