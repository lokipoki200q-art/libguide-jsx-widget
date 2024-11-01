import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Tracing an image's origin</h1>
      <p>A research-guide page for patrons, with image tools alongside the usual databases.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Cite what you found and how.</small></p>
    </main>
  );
}
