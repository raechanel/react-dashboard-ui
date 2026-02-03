export default function StatCard(props) {
  const label = props.label;
  const value = props.value;
  const subtext = props.subtext;

  return (
    <div
      style={{
        background: "#fff",
        padding: 30,
        borderRadius: 8,
        border: "1px solid #e5e7eb",
        minWidth: 160,
      }}
    >
      <span style={{ fontSize: 12, color: "#6b7280" }}>
        {label}
      </span>

      <div style={{ fontSize: 24, fontWeight: 600, marginTop: 8 }}>
        {value}
      </div>

      {subtext && (
        <small style={{ color: "#6b7280" }}>
          {subtext}
        </small>
      )}
    </div>
  );
}
