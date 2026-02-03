export default function SideBar() {
  return (
    <aside
      style={{
        width: 260,
        background: "#fff",
        borderRight: "1px solid #e8e8ee",
        padding: 16,
      }}
    >
      <div style={{ fontWeight: 700 }}>Wellness Dashboard</div>
      <nav style={{ marginTop: 16, display: "grid", gap: 8 }}>
        <a href="#" style={{ textDecoration: "none", color: "#111" }}>Overview</a>
        <a href="#" style={{ textDecoration: "none", color: "#111" }}>Activity</a>
        <a href="#" style={{ textDecoration: "none", color: "#111" }}>Habits</a>
        <a href="#" style={{ textDecoration: "none", color: "#111" }}>Recovery</a>
        <a href="#" style={{ textDecoration: "none", color: "#111" }}>Goals</a>
        <a href="#" style={{ textDecoration: "none", color: "#111" }}>Settings</a>
      </nav>
    </aside>
  );
}
