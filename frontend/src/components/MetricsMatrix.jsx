import React, { useState } from "react";
import { ChevronDown, ChevronUp, BarChart2 } from "lucide-react";
import { MetricCategoryGlyph } from "./ThemeIcons";

export default function MetricsMatrix({ statistics, pipeline = "quality", result = null }) {
  const [isOpen, setIsOpen] = useState(true);

  if (!statistics) return null;

  const all = statistics.all_features || {};
  const isDeepfake = pipeline === "deepfake";
  const reconErr = statistics.reconstruction_error ?? null;

  const metricGroups = [
    {
      glyph: "sharpness",
      category: "Sharpness & Focus",
      items: [
        { key: "laplacian_variance", label: "Laplacian Variance", val: all.laplacian_variance ?? statistics.laplacian_variance, unit: "var" },
        { key: "tenengrad_mean", label: "Tenengrad Mean", val: all.tenengrad_mean, unit: "grad" },
        { key: "fft_high_freq_ratio", label: "FFT High-Freq Ratio", val: all.fft_high_freq_ratio ?? statistics.fft_high_freq_ratio, unit: "ratio" },
        { key: "edge_density", label: "Canny Edge Density", val: all.edge_density, unit: "frac" },
      ],
    },
    {
      glyph: "exposure",
      category: "Exposure & Dynamic Range",
      items: [
        { key: "mean_luminance", label: "Mean Luminance", val: all.mean_luminance ?? statistics.mean_luminance, unit: "/255" },
        { key: "dark_pixel_ratio", label: "Crushed Black Ratio", val: all.dark_pixel_ratio, unit: "<10" },
        { key: "bright_pixel_ratio", label: "Clipped Highlight Ratio", val: all.bright_pixel_ratio, unit: ">245" },
        { key: "histogram_skewness", label: "Histogram Skewness", val: all.histogram_skewness, unit: "skew" },
        { key: "rms_contrast", label: "RMS Contrast", val: all.rms_contrast ?? statistics.rms_contrast, unit: "std/μ" },
        { key: "michelson_contrast", label: "Michelson Contrast", val: all.michelson_contrast, unit: "range" },
      ],
    },
    {
      glyph: "noise",
      category: "Noise & Structural Texture",
      items: [
        { key: "noise_sigma_immerkaar", label: "Immerkär Noise σ", val: all.noise_sigma_immerkaar ?? statistics.noise_sigma_immerkaar ?? statistics.noise_sigma, unit: "σ" },
        { key: "flat_region_variance", label: "Flat Region Variance", val: all.flat_region_variance, unit: "var" },
        { key: "snr_proxy", label: "Signal-to-Noise Proxy", val: all.snr_proxy, unit: "SNR" },
        { key: "glcm_contrast", label: "GLCM Contrast", val: all.glcm_contrast ?? statistics.glcm_contrast, unit: "tex" },
        { key: "glcm_homogeneity", label: "GLCM Homogeneity", val: all.glcm_homogeneity, unit: "homo" },
        { key: "glcm_energy", label: "GLCM Energy (ASM)", val: all.glcm_energy, unit: "ASM" },
      ],
    },
    {
      glyph: "color",
      category: isDeepfake ? "Color & Compression Artifacts" : "Color, Compression & Anomaly",
      items: [
        { key: "mean_saturation", label: "HSV Mean Saturation", val: all.mean_saturation ?? statistics.mean_saturation, unit: "0-1" },
        { key: "channel_imbalance", label: "RGB Channel Imbalance", val: all.channel_imbalance, unit: "dev" },
        { key: "colorfulness", label: "Hasler Colorfulness", val: all.colorfulness, unit: "idx" },
        { key: "dct_blockiness", label: "8×8 DCT Blockiness", val: all.dct_blockiness ?? statistics.dct_blockiness, unit: "jump" },
        { key: "hf_energy_loss", label: "HF Energy Loss", val: all.hf_energy_loss, unit: "ratio" },
        ...(isDeepfake
          ? [{ key: "calibrated_threshold", label: "Calibrated Threshold (τ)", val: statistics.calibrated_threshold ?? 0.58, unit: "τ" }]
          : [{ key: "reconstruction_error", label: "Autoencoder Peak Error", val: reconErr, unit: "MSE" }]),
      ],
    },
    ...(isDeepfake
      ? [
          {
            glyph: "deepfake",
            category: "Deepfake Forensics & Geometry",
            items: [
              {
                key: "fake_confidence",
                label: "EfficientNet Fake Conf",
                val: result?.fake_confidence !== undefined ? `${(result.fake_confidence * 100).toFixed(1)}%` : "—",
                unit: "%",
              },
              {
                key: "verdict",
                label: "Forensic Verdict",
                val: result?.verdict || "—",
                unit: "",
              },
              {
                key: "face_crop",
                label: "Face Crop Geometry",
                val: statistics.face_width_px
                  ? `${statistics.face_width_px} × ${statistics.face_height_px} px`
                  : (result?.face_bbox ? `${result.face_bbox.w} × ${result.face_bbox.h} px` : "N/A"),
                unit: "px",
              },
              {
                key: "face_coords",
                label: "Bounding Box Origin",
                val: statistics.face_x !== undefined && statistics.face_x !== null
                  ? `X:${statistics.face_x}, Y:${statistics.face_y}`
                  : (result?.face_bbox ? `X:${result.face_bbox.x}, Y:${result.face_bbox.y}` : "N/A"),
                unit: "loc",
              },
              {
                key: "face_detector",
                label: "Face Localization",
                val: result?.face_detected !== false ? "Dual Haar Cascade" : "Not Localized",
                unit: "cv2",
              },
              {
                key: "explainability",
                label: "Explainability Hook",
                val: "Grad-CAM (MBConv-6)",
                unit: "layer",
              },
            ],
          },
        ]
      : []),
  ];

  const formatValue = (val) => {
    if (val === undefined || val === null) return "—";
    if (typeof val === "number") {
      if (Math.abs(val) >= 1000) return val.toLocaleString(undefined, { maximumFractionDigits: 1 });
      if (Math.abs(val) < 0.001 && val !== 0) return val.toExponential(2);
      return val.toFixed(3);
    }
    return String(val);
  };

  return (
    <div className="workbench-panel metrics-panel" id="tour-metrics-matrix">
      <button
        type="button"
        className="metrics-toggle-header"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="panel-title">
          <BarChart2 size={15} />
          <span>
            {isDeepfake
              ? "Extracted 22-Metric Computer Vision & Deepfake Forensic Matrix"
              : "Extracted 22-Metric Computer Vision Matrix"}
          </span>
        </div>
        <div className="toggle-indicator">
          <span>{isOpen ? "Collapse Telemetry" : "Expand Telemetry"}</span>
          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </button>

      {isOpen && (
        <div className="metrics-body">
          <div className="metrics-groups-grid">
            {metricGroups.map((grp, gIdx) => (
              <div key={gIdx} className="metric-group-section">
                <div className="metric-group-header">
                  <MetricCategoryGlyph category={grp.glyph} size={20} />
                  <span className="metric-group-title">{grp.category}</span>
                </div>
                <div className="metric-rows-table">
                  {grp.items.map((m, mIdx) => (
                    <div key={mIdx} className="metric-row-item">
                      <span className="metric-label">{m.label}</span>
                      <div className="metric-value-box">
                        <span className="metric-val mono tabular">{formatValue(m.val)}</span>
                        {m.unit && <span className="metric-unit mono">{m.unit}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
