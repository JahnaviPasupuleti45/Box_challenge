function UploadPanel({ onFileChange, fileName }) {
  return (
    <div
      style={{
        background: "#222",
        color: "white",
        padding: "15px",
      }}
    >
      <h2>SiviQuant Dieline Viewer</h2>

      <input
        type="file"
        accept=".png,.pdf"
        onChange={onFileChange}
      />

      <p>
        {fileName || "No file selected"}
      </p>
    </div>
  );
}

export default UploadPanel;