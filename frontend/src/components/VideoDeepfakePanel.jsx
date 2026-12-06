import React from "react";
import { Film, Clock, Cpu, Download, ShieldCheck } from "lucide-react";
import { formatLocalTimestamp } from "../api/client";
import { DeepfakePipelineIcon, VerdictGlyph } from "./ThemeIcons";

function getVideoVerdictMeta(verdict) {
  switch (verdict) {
    case "AUTHENTIC":
      return {
        statusClass: "authentic",
        glyph: "authentic",
        label: "Authentic Video",
        color: "var(--status-acceptable)",
        description:
          "Continuous biomechanical consistency across all sampled frames. Natural temporal facial dynamics with coherent inter-frame transition gradients.",
      };
    case "SUSPICIOUS":
      return {
        statusClass: "suspicious",
        glyph: "suspicious",
        label: "Suspicious Synthesis",
        color: "var(--status-degraded)",
        description:
          "Borderline temporal anomalies detected. Unnatural inter-frame blending or subtle facial warping inconsistencies observed.",
      };
    case "LIKELY_FAKE":
      return {
        statusClass: "likely_fake",
        glyph: "likely_fake",
        label: "Likely Deepfake",
        color: "var(--status-defective)",
        description:
          "Definitive temporal manipulation detected. Severe biomechanical discontinuity, face-swap boundary artifacts, or re-enactment warping.",
      };
    default:
      return {
        statusClass: "unknown",
        glyph: "neutral",
        label: "Unknown",
        color: "var(--text-muted)",
        description: "Analysis result unavailable.",
      };
  }
}

export default function VideoDeepfakePanel({ result, isAnalyzing }) {
  const handleExportReport = () => {
    if (!result) return;
    const report = {
      report_metadata: {
        generated_at: new Date().toISOString(),
        system: "PixelShamer Deepfake Video Forensics",
        architecture: "Spatial EfficientNet-B5 Backbone + Bi-LSTM Temporal Sequence Classifier",
        analysis_id: result.id,
        session_id: result.session_id,
        input_filename: result.filename,
      },
      forensic_verdict: {
        verdict: result.verdict,
        fake_confidence: result.fake_confidence,
        calibrated_threshold: result.threshold ?? result.calibrated_threshold ?? 0.45,
        analysis_summary: result.analysis_summary,
      },
      video_telemetry: {
        duration_sec: result.duration_seconds ?? result.duration_sec,
        fps: result.fps || 25,
        total_video_frames:
          result.total_video_frames || Math.round((result.duration_seconds || 0) * 25),
        analyzed_frames_count: result.total_frames_analyzed ?? result.frames_analyzed ?? 16,
        peak_anomaly_timestamp_sec: result.peak_anomaly_timestamp,
        peak_anomaly_confidence: result.peak_anomaly_confidence,
      },
      temporal_frame_timeline: result.timeline || [],
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `deepfake_forensics_${result.filename?.replace(/[^a-zA-Z0-9_-]/g, "_") || "report"}_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (isAnalyzing) {
    return (
      <div className="workbench-panel diagnostics-panel" id="tour-diagnostics">
        <div className="panel-header">
          <div className="panel-title">
            <Cpu size={15} className="spin text-highlight" />
            <span>Spatio-Temporal Forensics in Progress…</span>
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
            <Film size={15} />
            <span>Video Deepfake Forensics</span>
          </div>
        </div>
        <div className="empty-diagnostics">
          <DeepfakePipelineIcon size={46} />
          <span>
            Upload a video to execute spatio-temporal forensic analysis with Bi-LSTM temporal
            sequence scoring and Grad-CAM peak-frame explainability.
          </span>
        </div>
      </div>
    );
  }

  const fakePct = (result.fake_confidence * 100).toFixed(1);
  const verdict = result.verdict || "UNKNOWN";
  const timeline = result.timeline || [];
  const vInfo = getVideoVerdictMeta(verdict);
  const peakFrame = timeline.find((f) => f.is_peak_anomaly);

  return (
    <div className="workbench-panel diagnostics-panel" id="tour-diagnostics">
      <div className="panel-header panel-header-wrap">
        <div className="panel-title">
          <Film size={15} />
          <span>Video Deepfake Forensics</span>
        </div>
        <div className="panel-header-actions">
          <button
            type="button"
            onClick={handleExportReport}
            className="btn btn-secondary btn-sm"
            title="Download Forensic Audit Report (JSON)"
          >
            <Download size={13} />
            <span>Export Report</span>
          </button>
          <span className={`status-tag ${vInfo.statusClass}`}>
            <VerdictGlyph variant={vInfo.glyph} size={17} />
            <span>{vInfo.label}</span>
          </span>
        </div>
      </div>

      <div className="panel-body">
        {/* Filename & Timestamp */}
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
            <span className="hero-eyebrow">Bi-LSTM Temporal Forgery Confidence</span>
          </div>
          <div className="score-hero-number-row">
            <div className="score-hero-big mono tabular" style={{ color: vInfo.color }}>
              {fakePct}%
            </div>
            <div className="score-hero-label-desc">
              <div className="score-hero-summary">{vInfo.description}</div>
              <div className="score-bar-track" style={{ marginTop: "0.75rem" }}>
                <div
                  className="score-bar-fill"
                  style={{
                    width: `${Math.min(100, Math.max(0, result.fake_confidence * 100))}%`,
                    backgroundColor: vInfo.color,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Video Metadata */}
        <div className="telemetry-section">
          <div className="section-subhead">
            <Clock size={14} className="text-teal" />
            <span>Video Temporal Metadata</span>
          </div>
          <div className="stat-pair-grid">
            <div className="stat-pair">
              <span className="stat-pair-label">Video Duration</span>
              <span className="stat-pair-value mono tabular">
                {result.duration_seconds?.toFixed(2)}s
              </span>
            </div>
            <div className="stat-pair">
              <span className="stat-pair-label">Frames Analyzed</span>
              <span className="stat-pair-value mono tabular">
                {result.total_frames_analyzed}
              </span>
            </div>
            <div className="stat-pair">
              <span className="stat-pair-label">Decision Threshold</span>
              <span className="stat-pair-value mono tabular">
                {(result.threshold * 100).toFixed(1)}%
              </span>
            </div>
            <div className="stat-pair">
              <span className="stat-pair-label">Verdict</span>
              <span className="stat-pair-value font-bold" style={{ color: vInfo.color }}>
                {verdict}
              </span>
            </div>
          </div>
        </div>

        {/* Peak Anomaly Frame */}
        {peakFrame && (
          <div className="telemetry-section">
            <div className="section-subhead">
              <VerdictGlyph variant="peak" size={16} />
              <span>Peak Anomaly Frame</span>
            </div>
            <div className="stat-pair-grid">
              <div className="stat-pair">
                <span className="stat-pair-label">Frame Index</span>
                <span className="stat-pair-value mono tabular text-status-defective">
                  #{peakFrame.frame_index + 1} of {timeline.length}
                </span>
              </div>
              <div className="stat-pair">
                <span className="stat-pair-label">Timestamp</span>
                <span className="stat-pair-value mono tabular">
                  {result.peak_anomaly_timestamp?.toFixed(2)}s
                </span>
              </div>
              <div className="stat-pair">
                <span className="stat-pair-label">Frame Forgery Score</span>
                <span className="stat-pair-value mono tabular text-status-defective">
                  {(result.peak_anomaly_confidence * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Forensic Narrative */}
        {result.analysis_summary && (
          <div className="telemetry-section">
            <div className="section-subhead">
              <ShieldCheck size={14} className="text-teal" />
              <span>Forensic Narrative</span>
            </div>
            <p className="narrative-copy">{result.analysis_summary}</p>
          </div>
        )}

        {/* Grad-CAM Callout */}
        <div className="explainability-callout">
          <VerdictGlyph variant="insight" size={22} className="shrink-0" />
          <p>
            <strong>Grad-CAM Peak Frame:</strong> Click the{" "}
            <span className="callout-key">Peak Anomaly</span> bar in the timeline below the video
            to seek to it, then select{" "}
            <span className="callout-key">View Grad-CAM Heatmap</span> to inspect facial regions
            driving the forgery score.
          </p>
        </div>
      </div>
    </div>
  );
}
