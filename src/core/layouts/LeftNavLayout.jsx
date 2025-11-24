export default function LeftNavLayout({ children, config }) {
  return (
    <div style={{ display: "flex" }}>
      <nav style={{
        width: "220px",
        background: "#e5e5e5",
        padding: "20px",
        height: "100vh",
      }}>
        <h3>Master Left Nav</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>Home</li>
        </ul>
      </nav>

      <main style={{ padding: "20px", width: "100%" }}>
        {children}
      </main>
    </div>
  );
}
