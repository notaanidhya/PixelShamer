import React from "react";
import { Gauge, ShieldAlert, Cpu } from "lucide-react";
import { QualityPipelineIcon, VerdictGlyph } from "./ThemeIcons";

export default function DiagnosticsPanel({ result, isAnalyzing }) {
  if (isAnalyzing) {
    return (
      <div className="workbench-panel diagnostics-panel" id="tour-diagnostics">
        <div className="panel-header">
          <div className="panel-title">
            <Cpu size={15} className="spin text-highlight" />
            <span>Neural Inference in Progress…</span>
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
            <Gauge size={15} />
            <span>Quality Telemetry &amp; Diagnostics</span>
          </div>
        </div>
        <div className="empty-diagnostics">
          <QualityPipelineIcon size={46} />
          <span>Awaiting image input. Load a sample preset or drop an image to execute assessment.</span>
        </div>
      </div>
    );
  }

  const score = result.quality_score ?? 0;
  const label = result.quality_label || "ACCEPTABLE";
  const issues = result.issues || [];

  return (
    <div className="workbench-panel diagnostics-panel" id="tour-diagnostics">
      <div className="panel-header">
        <div className="panel-title">
          <Gauge size={15} />
          <span>Quality Telemetry &amp; Decision Engine</span>
        </div>
        <span className={`status-tag ${label.toLowerCase()}`}>
          <VerdictGlyph variant={label} size={17} />
          <span>{label}</span>
        </span>
      </div>

      <div className="panel-body">
        {/* Open Score Readout Band (Non-Boxy) */}
        <div className={`score-hero-band accent-${label.toLowerCase()}`}>
          <div className="score-main-block">
            <div className="score-numerical-hero">
              <span className="score-digits mono tabular">{score.toFixed(1)}</span>
              <span className="score-max mono tabular">/100</span>
            </div>
            <div className="score-explanation">
              <span className="score-summary-title">Composite Quality Index</span>
              <span className="score-formula-note">
                Fused from 70% MLP multi-label classifiers + 30% Convolutional Autoencoder spatial residuals.
              </span>
            </div>
          </div>

          <div className="score-bar-track">
            <div
              className={`score-bar-fill fill-${label.toLowerCase()}`}
              style={{ width: `${Math.min(100, Math.max(0, score))}%` }}
            />
          </div>
        </div>

        {/* Detected Issues Stream — Hairline Rows, Zero Nested Boxes */}
        <div className="issues-section">
          <div className="section-subhead">
            <ShieldAlert size={14} className="text-secondary" />
            <span>Detected Issues &amp; Classifications ({issues.length})</span>
          </div>

          {issues.length === 0 ? (
            <div className="nominal-status-box">
              <VerdictGlyph variant="acceptable" size={24} className="shrink-0" />
              <div>
                <div className="nominal-title">No Defects Detected</div>
                <div className="nominal-sub">
                  Image features comply with standard exposure, sharpness, and clean texture thresholds.
                </div>
              </div>
            </div>
          ) : (
            <div className="issues-list">
              {issues.map((issue, idx) => (
                <div key={idx} className="issue-row-item">
                  <div className="issue-card-top">
                    <div className="issue-name-group">
                      <span className="issue-type-name">
                        {issue.type.toUpperCase()}
                      </span>
                      <span className={`severity-chip severity-${issue.severity.toLowerCase()}`}>
                        {issue.severity} severity
                      </span>
                    </div>
                    <div className="issue-confidence">
                      <span className="conf-label">Confidence</span>
                      <span className="conf-val mono tabular">
                        {(issue.confidence * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  <div className="confidence-mini-track">
                    <div
                      className="confidence-mini-fill"
                      style={{ width: `${Math.min(100, issue.confidence * 100)}%` }}
                    />
                  </div>

                  {issue.details && (
                    <div className="issue-diagnostic-detail">
                      {issue.details}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
