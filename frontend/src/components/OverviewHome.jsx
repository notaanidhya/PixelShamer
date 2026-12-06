import React from "react";
import { ArrowRight, ArrowUpRight, Upload } from "lucide-react";
import {
  QualityPipelineIcon,
  DeepfakePipelineIcon,
  QualitySchematic,
  DeepfakeSchematic,
  ScribbleArrow,
  VerdictGlyph,
} from "./ThemeIcons";

const QUICK_QUALITY_SAMPLES = [
  { id: "clean", label: "Pristine Clean", file: "/samples/sample_pristine___clean.jpg" },
  { id: "defect", label: "Physical Defect", file: "/samples/sample_synthetic_defect.jpg" },
];

const QUICK_DEEPFAKE_SAMPLES = [
  { id: "real_portrait_1", label: "Authentic Portrait", file: "/samples/deepfake/df_sample_real_portrait_1.jpg" },
  { id: "fake_gan", label: "GAN Deepfake", file: "/samples/deepfake/df_sample_fake_gan.jpg" },
];

export default function OverviewHome({
  onLaunchWorkbench,
  onLaunchSample,
  onOpenHistory,
}) {
  return (
    <div className="overview-page">
      {/* Editorial Hero Section */}
      <section className="overview-hero">
        <h1 className="overview-headline serif">
          Inspect physical camera defects and detect{" "}
          <em className="overview-headline-mark">synthetic deepfakes</em> in one workspace.
        </h1>

        <p className="overview-lead">
          Upload an image or video clip to evaluate 22 computer vision quality signals,
          localize surface anomalies with Autoencoder maps, or run spatio-temporal
          deepfake forensics with Grad-CAM overlays.
        </p>

        <div className="overview-hero-actions">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={() => onLaunchWorkbench("quality")}
          >
            <Upload size={16} />
            <span>Open Workbench &amp; Upload Media</span>
            <ArrowRight size={15} />
          </button>

          <button
            type="button"
            className="editorial-link-btn"
            onClick={onOpenHistory}
          >
            <span>Browse Audit History</span>
            <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="overview-scribble-hint">
          <ScribbleArrow className="scribble-arrow-svg" />
          <span className="scribble-hint-text serif">
            pick a pipeline below or jump straight into the workbench
          </span>
        </div>
      </section>

      {/* Dual Pipeline Architectural Blocks */}
      <section className="overview-pipelines" aria-label="Available Forensic Pipelines">
        {/* Pipeline 1: Image Quality & Defect Triage */}
        <article className="pipeline-showcase">
          <div className="showcase-top">
            <div className="showcase-identity">
              <QualityPipelineIcon size={46} />
              <div>
                <h2 className="showcase-title serif">Quality &amp; Defect Assessment</h2>
                <span className="showcase-formats mono">JPEG · PNG · WEBP · BMP</span>
              </div>
            </div>
            <span className="showcase-num mono">01</span>
          </div>

          <p className="showcase-desc">
            Evaluates optical blur, exposure clipping, Gaussian noise, JPEG blockiness, and
            surface defects via a Multi-Head MLP and Convolutional Autoencoder.
          </p>

          {/* Bespoke Vector Instrument Schematic */}
          <div className="showcase-schematic-box">
            <QualitySchematic />
          </div>

          <div className="showcase-flow mono">
            <span>01 Drop / Paste Image</span>
            <span className="flow-dot">·</span>
            <span>02 Inspect Residual Map</span>
            <span className="flow-dot">·</span>
            <span>03 Read 22 Metrics</span>
          </div>

          <div className="showcase-footer">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onLaunchWorkbench("quality")}
            >
              <span>Launch Quality Workbench</span>
              <ArrowRight size={15} />
            </button>

            <div className="showcase-quick-links">
              <span className="quick-label">Try sample:</span>
              {QUICK_QUALITY_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  className="quick-sample-link"
                  onClick={() => onLaunchSample("quality", sample)}
                >
                  {sample.label} ↗
                </button>
              ))}
            </div>
          </div>
        </article>

        {/* Pipeline 2: Deepfake Image & Video Forensics */}
        <article className="pipeline-showcase">
          <div className="showcase-top">
            <div className="showcase-identity">
              <DeepfakePipelineIcon size={46} />
              <div>
                <h2 className="showcase-title serif">Deepfake Image &amp; Video Forensics</h2>
                <span className="showcase-formats mono">Portraits · MP4 · MOV · AVI · MKV</span>
              </div>
            </div>
            <span className="showcase-num mono">02</span>
          </div>

          <p className="showcase-desc">
            Scores facial synthesis with EfficientNet-B5 and analyzes 16-frame video
            sequences using a 2-layer Bi-LSTM with peak-frame Grad-CAM localization.
          </p>

          {/* Bespoke Vector Instrument Schematic */}
          <div className="showcase-schematic-box">
            <DeepfakeSchematic />
          </div>

          <div className="showcase-flow mono">
            <span>01 Upload Portrait / Video</span>
            <span className="flow-dot">·</span>
            <span>02 Scrub 16-Frame Strip</span>
            <span className="flow-dot">·</span>
            <span>03 Export JSON Report</span>
          </div>

          <div className="showcase-footer">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onLaunchWorkbench("deepfake")}
            >
              <span>Launch Deepfake Forensics</span>
              <ArrowRight size={15} />
            </button>

            <div className="showcase-quick-links">
              <span className="quick-label">Try sample:</span>
              {QUICK_DEEPFAKE_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  className="quick-sample-link"
                  onClick={() => onLaunchSample("deepfake", sample)}
                >
                  {sample.label} ↗
                </button>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* Open Hairline Spec Strip with Expressive Custom Emoji Stamps */}
      <section className="overview-specs" aria-label="Platform Highlights">
        <div className="spec-item">
          <div className="spec-value-row">
            <VerdictGlyph variant="acceptable" size={24} />
            <span className="spec-value">22 Vision Signals</span>
          </div>
          <span className="spec-label">Deterministic sharpness, noise, exposure &amp; texture telemetry</span>
        </div>

        <div className="spec-item">
          <div className="spec-value-row">
            <VerdictGlyph variant="insight" size={24} />
            <span className="spec-value">16-Frame Bi-LSTM</span>
          </div>
          <span className="spec-label">Temporal anomaly timeline with peak-frame Grad-CAM overlay</span>
        </div>

        <div className="spec-item">
          <div className="spec-value-row">
            <VerdictGlyph variant="peak" size={24} />
            <span className="spec-value">0–100 PCHIP Index</span>
          </div>
          <span className="spec-label">Calibrated composite quality index with 6 multi-label defect classes</span>
        </div>

        <div className="spec-item">
          <div className="spec-value-row">
            <VerdictGlyph variant="degraded" size={24} />
            <span className="spec-value">Session Audit Log</span>
          </div>
          <span className="spec-label">Private browser-session history &amp; global benchmark feed</span>
        </div>
      </section>
    </div>
  );
}
