export default function App() {
  return (
    <div style={{
      background: "#0f172a",
      minHeight: "100vh",
      color: "white",
      padding: "40px",
      fontFamily: "Arial"
    }}>
      <h1 style={{ fontSize: "48px", color: "#22d3ee" }}>
        OpsMind AI
      </h1>

      <p>
        AI Powered DevOps Monitoring Platform
      </p>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: "20px",
        marginTop: "40px"
      }}>
        <div style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "10px"
        }}>
          AI Incident Detection
        </div>

        <div style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "10px"
        }}>
          Kubernetes Monitoring
        </div>

        <div style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "10px"
        }}>
          Prometheus Metrics
        </div>
      </div>
    </div>
  );
}
