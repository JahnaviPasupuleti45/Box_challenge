function FoldSlider({ value, onChange }) {
  return (
    <div
      style={{
        padding: "15px",
        background: "#333",
        color: "white",
      }}
    >
      <h3>Fold Amount</h3>

      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width: "350px",
        }}
      />

      <h2>{Math.round(value * 100)}%</h2>
    </div>
  );
}

export default FoldSlider;