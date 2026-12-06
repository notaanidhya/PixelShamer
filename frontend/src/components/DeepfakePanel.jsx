import React from "react";
import { ShieldCheck, Eye, Cpu } from "lucide-react";
import { formatLocalTimestamp } from "../api/client";
import { DeepfakePipelineIcon, VerdictGlyph } from "./ThemeIcons";

function getVerdictMeta(verdict) {
  switch (verdict) {
    case "AUTHENTIC":
      return {
        statusClass: "authentic",
        glyph: "authentic",
        label: "Authentic Face",
        color: "var(--status-acceptable)",
        description:
          "Natural organic skin texture, coherent eye reflections, and absence of synthetic boundary seams.",
      };
    case "SUSPICIOUS":
      return {
        statusClass: "suspicious",
        glyph: "suspicious",
        label: "Suspicious Synthesis",
        color: "var(--status-degraded)",
        description:
          "Borderline facial frequency anomalies or boundary blending inconsistencies detected.",
      };
    case "LIKELY_FAKE":
      return {
        statusClass: "likely_fake",
        glyph: "likely_fake",
        label: "Likely Deepfake",
        color: "var(--status-defective)",
        description:
          "Strong neural synthesis fingerprints, boundary gradient anomalies, or GAN upsampling artifacts.",
      };
    default:
      return {
        statusClass: "unknown",
        glyph: "neutral",
        label: "No Face Localized",
        color: "var(--text-muted)",
        description:
          "No frontal human face was localized in the image. Please upload a clear face portrait.",
      };
  }
}

export default function DeepfakePanel({ result, isAnalyzing }) {
  if (isAnalyzing) {
    return (
      <div className="workbench-panel diagnostics-panel" id="tour-diagnostics">
        <div className="panel-header">
          <div className="panel-title">
            <Cpu size={15} className="spin text-highlight" />
            <span>Neural Forensics in Progress…</span>
          </div>
        </div>
        <div className="analyzing-skeleton">
          <div className="skeleton-line-long" />
          <div className="skeleton-line-short" />
          <div className="skeleton-grid" />
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="workbench-panel diagnostics-panel" id="tour-diagnostics">
        <div className="panel-header">
          <div className="panel-title">
            <ShieldCheck size={15} />
            <span>Deepfake Forensics &amp; Face Diagnostics</span>
          </div>
        </div>
        <div className="empty-diagnostics">
          <DeepfakePipelineIcon size={46} />
          <span>Awaiting facial image. Load a sample benchmark or upload an image to execute forensics.</span>
        </div>
      </div>
    );
  }

  const fakePct = (result.fake_confidence * 100).toFixed(1);
  const verdict = result.verdict || "UNKNOWN";
  const stats = result.statistics || {};
  const vInfo = getVerdictMeta(verdict);

  return (
    <div className="workbench-panel diagnostics-panel" id="tour-diagnostics">
      <div className="panel-header">
        <div className="panel-title">
          <ShieldCheck size={15} />
          <span>Deepfake Forensics &amp; Face Diagnostics</span>
        </div>
        <span className={`status-tag ${vInfo.statusClass}`}>
          <VerdictGlyph variant={vInfo.glyph} size={17} />
          <span>{vInfo.label}</span>
        </span>
      </div>

      <div className="panel-body">
        {/* File & Timestamp Metadata */}
        <div className="panel-meta-row">
          <span className="meta-filename" title={result.filename}>
            {result.filename}
          </span>
          <span className="meta-timestamp mono tabular">
            {formatLocalTimestamp(result.processed_at)}
          </span>
        </div>

        {/* Open Hero Confidence Band */}
        <div className="score-hero-band" style={{ borderLeftColor: vInfo.color }}>
          <div className="score-hero-top">
            <span className="hero-eyebrow">EfficientNet-B5 Neural Forgery Confidence</span>
          </div>

          <div className="score-hero-number-row">
            <div className="score-hero-big mono tabular" style={{ color: vInfo.color }}>
              {result.face_detected ? `${fakePct}%` : "—"}
            </div>
            <div className="score-hero-label-desc">
              <div className="score-hero-summary">{vInfo.description}</div>
              {result.face_detected && (
                <div className="score-bar-track" style={{ marginTop: "0.75rem" }}>
                  <div
                    className="score-bar-fill"
                    style={{
                      width: `${Math.min(100, Math.max(0, result.fake_confidence * 100))}%`,
                      backgroundColor: vInfo.color,
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Face Localization Telemetry — Open Hairline Grid */}
        <div className="telemetry-section">
          <div className="section-subhead">
            <Eye size={14} className="text-teal" />
            <span>Face Localization &amp; Preprocessing</span>
          </div>
          <div className="stat-pair-grid">
            <div className="stat-pair">
              <span className="stat-pair-label">Detection Status</span>
              <span
                className={`stat-pair-value ${
                  result.face_detected ? "text-status-acceptable" : "text-status-defective"
                }`}
              >
                {result.face_detected ? "Localized (100%)" : "Not Detected"}
              </span>
            </div>
            {result.face_bbox && (
              <>
                <div className="stat-pair">
                  <span className="stat-pair-label">Face Crop Resolution</span>
                  <span className="stat-pair-value mono tabular">
                    {result.face_bbox.w} × {result.face_bbox.h} px
                  </span>
                </div>
                <div className="stat-pair">
                  <span className="stat-pair-label">Bounding Origin</span>
                  <span className="stat-pair-value mono tabular">
                    X:{result.face_bbox.x}, Y:{result.face_bbox.y}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Spectral & Forensic Diagnostics */}
        {result.face_detected && stats && (
          <div className="telemetry-section">
            <div className="section-subhead">
              <Cpu size={14} className="text-highlight" />
              <span>Frequency &amp; Spectral Diagnostics</span>
            </div>
            <div className="stat-pair-grid">
              <div
                className="stat-pair"
                title="Spectral energy outside 0.5x Nyquist frequency in 2D Fourier domain"
              >
                <span className="stat-pair-label">FFT HF Energy Ratio</span>
                <span className="stat-pair-value mono tabular">
                  {stats.fft_high_freq_ratio ?? "—"}
                </span>
              </div>
              <div
                className="stat-pair"
                title="Discontinuity across 8x8 DCT grid boundaries exposing compression cues"
              >
                <span className="stat-pair-label">DCT Blockiness</span>
                <span className="stat-pair-value mono tabular">
                  {stats.dct_blockiness ?? "—"}
                </span>
              </div>
              <div
                className="stat-pair"
                title="Laplacian variance measuring edge gradient sharpness"
              >
                <span className="stat-pair-label">Laplacian Variance</span>
                <span className="stat-pair-value mono tabular">
                  {stats.laplacian_variance ?? "—"}
                </span>
              </div>
              <div
                className="stat-pair"
                title="Reference-free Immerkär noise estimation"
              >
                <span className="stat-pair-label">Noise Sigma (Immerkär)</span>
                <span className="stat-pair-value mono tabular">
                  {stats.noise_sigma ?? "—"}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Spatial Explainability Callout */}
        <div className="explainability-callout">
          <VerdictGlyph variant="insight" size={22} className="shrink-0" />
          <p>
            <strong>Grad-CAM Spatial Explainability:</strong> Switch the viewport mode to{" "}
            <span className="callout-key">Overlay</span> or{" "}
            <span className="callout-key">Raw Heatmap</span> to inspect which facial regions
            triggered the forgery activation score.
          </p>
        </div>
      </div>
    </div>
  );
}
