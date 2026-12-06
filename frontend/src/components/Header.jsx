import React, { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { checkHealth } from "../api/client";
import { BrandEmblem } from "./ThemeIcons";

export default function Header({ activeTab, onTabChange }) {
  const [health, setHealth] = useState({
    status: "checking",
    models_loaded: false,
    deepfake_models_loaded: false,
    latency: null,
  });

  useEffect(() => {
    let isMounted = true;

    const loadHealth = async () => {
      try {
        const data = await checkHealth();
        if (!isMounted) return;
        setHealth({
          status: data.status === "ok" ? "online" : "degraded",
          models_loaded: data.models_loaded,
          deepfake_models_loaded: data.deepfake_models_loaded,
          latency: data.latency,
        });
      } catch {
        if (!isMounted) return;
        setHealth({
          status: "offline",
          models_loaded: false,
          deepfake_models_loaded: false,
          latency: null,
        });
      }
    };

    loadHealth();
    const interval = setInterval(loadHealth, 25000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Brand identity — clicks return to Overview */}
        <button
          type="button"
          className="brand-section brand-button"
          onClick={() => onTabChange("overview")}
          title="Return to PixelShamer Overview"
        >
          <BrandEmblem size={34} className="brand-emblem-svg" />
          <div className="brand-text-group">
            <span className="brand-title serif">
              Pixel<span className="brand-sub">Shamer</span>
            </span>
            <span className="brand-tagline">Media Forensics</span>
          </div>
        </button>

        {/* Open Architectural Underlined Navigation */}
        <nav className="header-nav" aria-label="Primary Navigation">
          <button
            type="button"
            className={`nav-tab ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => onTabChange("overview")}
          >
            Overview
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === "workspace" ? "active" : ""}`}
            onClick={() => onTabChange("workspace")}
            id="tour-workspace-nav"
          >
            Workbench
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === "history" ? "active" : ""}`}
            onClick={() => onTabChange("history")}
            id="tour-history-nav"
          >
            Audit History
          </button>
        </nav>

        {/* Quiet Inline Health Readout */}
        <div className="header-status">
          {health.status === "online" ? (
            <div className="telemetry-badge online" title="Local inference backend status">
              <span className="status-dot online" />
              <span className="telemetry-label">API Online</span>
              {health.latency != null && (
                <span className="latency mono tabular">{health.latency}ms</span>
              )}
              {health.models_loaded && (
                <span className="models-tag">Models Ready</span>
              )}
            </div>
          ) : health.status === "checking" ? (
            <div className="telemetry-badge checking">
              <RefreshCw size={13} className="spin" />
              <span>Connecting…</span>
            </div>
          ) : (
            <div className="telemetry-badge offline">
              <span className="status-dot offline" />
              <span>Backend Offline</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
