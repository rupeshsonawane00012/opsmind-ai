import { useEffect, useState } from "react";
import API from "../api/axios";

import {
  Cpu,
  HardDrive,
  MemoryStick,
  Server
} from "lucide-react";

export default function Dashboard() {

  const [metrics, setMetrics] = useState(null);

  const fetchMetrics = async () => {

    try {

      const res = await API.get("/metrics");

      setMetrics(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    fetchMetrics();

    const interval = setInterval(fetchMetrics, 5000);

    return () => clearInterval(interval);

  }, []);

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";
  };

  if (!metrics) {
    return (
      <div style={{
        background: "#020617",
        color: "white",
        minHeight: "100vh",
        padding: "40px"
      }}>
        Loading metrics...
      </div>
    );
  }

  return (
    <div style={{
      display: "flex",
      background: "#020617",
      color: "white",
      minHeight: "100vh"
    }}>

      {/* Sidebar */}
      <div style={{
        width: "250px",
        background: "#0f172a",
        padding: "30px"
      }}>

        <h1 style={{
          color: "#22d3ee",
          marginBottom: "40px"
        }}>
          OpsMind AI
        </h1>

        <div style={menuItem}>
          Dashboard
        </div>

        <div style={menuItem}>
          Incidents
        </div>

        <div style={menuItem}>
          Monitoring
        </div>

        <div style={menuItem}>
          AI Analysis
        </div>

        <button
          onClick={logout}
          style={{
            marginTop: "50px",
            width: "100%",
            padding: "12px",
            background: "red",
            border: "none",
            color: "white",
            cursor: "pointer"
          }}
        >
          Logout
        </button>

      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        padding: "40px"
      }}>

        <h1 style={{
          marginBottom: "30px"
        }}>
          Infrastructure Overview
        </h1>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px"
        }}>

          <MetricCard
            title="CPU Usage"
            value={`${metrics.cpu}%`}
            icon={<Cpu size={28} />}
          />

          <MetricCard
            title="Memory Usage"
            value={`${metrics.usedMemory} GB`}
            icon={<MemoryStick size={28} />}
          />

          <MetricCard
            title="Disk Usage"
            value={`${metrics.diskUsed}%`}
            icon={<HardDrive size={28} />}
          />

          <MetricCard
            title="Uptime"
            value={`${metrics.uptime} hrs`}
            icon={<Server size={28} />}
          />

          <MetricCard
            title="Platform"
            value={metrics.platform}
            icon={<Server size={28} />}
          />

          <MetricCard
            title="Hostname"
            value={metrics.hostname}
            icon={<Server size={28} />}
          />

        </div>

      </div>

    </div>
  );
}

function MetricCard({ title, value, icon }) {

  return (
    <div style={{
      background: "#0f172a",
      padding: "25px",
      borderRadius: "14px",
      border: "1px solid #1e293b"
    }}>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>

        <div>

          <p style={{
            color: "#94a3b8"
          }}>
            {title}
          </p>

          <h2 style={{
            marginTop: "10px",
            fontSize: "28px"
          }}>
            {value}
          </h2>

        </div>

        <div style={{
          color: "#22d3ee"
        }}>
          {icon}
        </div>

      </div>

    </div>
  );
}

const menuItem = {
  padding: "14px",
  marginBottom: "10px",
  cursor: "pointer",
  background: "#1e293b",
  borderRadius: "10px"
};
