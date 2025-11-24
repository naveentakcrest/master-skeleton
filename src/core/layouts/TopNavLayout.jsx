export default function TopNavLayout({ children, config }) {
  return (
    <div>
      <nav style={{
        background: "#e5e5e5",
        padding: "15px",
        display: "flex",
        gap: "20px",
        alignItems: "center"
      }}>
        <h3>Master Top Nav</h3>
        <span>Home</span>
      </nav>

      <main style={{ padding: "20px" }}>
        {children}
      </main>
    </div>
  );
}
