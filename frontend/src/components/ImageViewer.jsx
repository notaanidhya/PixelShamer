import React, { useState } from "react";
import { Layers, Sliders } from "lucide-react";
import { getAssetUrl, formatLocalTimestamp } from "../api/client";
import { UploadIllustration } from "./ThemeIcons";

export default function ImageViewer({ result, previewUrl, isAnalyzing }) {
  const [viewMode, setViewMode] = useState("overlay"); // "original", "heatmap", "overlay"
  const [overlayOpacity, setOverlayOpacity] = useState(70);
  const [imageMeta, setImageMeta] = useState({ src: null, width: null, height: null });

  // While analyzing, strictly suppress the previous image's heatmap overlay
  const originalSrc = previewUrl || (result?.image_url ? getAssetUrl(result.image_url) : null);
  const heatmapSrc = !isAnalyzing && result?.heatmap_url ? getAssetUrl(result.heatmap_url) : null;

  const activeDimensions =
    imageMeta.src === originalSrc && imageMeta.width ? imageMeta : null;

  const handleImageLoaded = (e) => {
    setImageMeta({
      src: originalSrc,
      width: e.target.naturalWidth,
      height: e.target.naturalHeight,
    });
  };

  return (
    <div className="workbench-panel image-viewer-panel" id="tour-viewport">
      <div className="panel-header">
        <div className="panel-title">
          <Layers size={15} />
          <span>Spatial Inspection Viewport</span>
        </div>

        {/* View mode toggle tabs */}
        {heatmapSrc && !isAnalyzing && (
          <div className="view-mode-tabs">
            <button
              type="button"
              className={`mode-tab ${viewMode === "original" ? "active" : ""}`}
              onClick={() => setViewMode("original")}
            >
              Original
            </button>
            <button
              type="button"
              className={`mode-tab ${viewMode === "overlay" ? "active" : ""}`}
              onClick={() => setViewMode("overlay")}
            >
              Overlay <span className="mono tabular">({overlayOpacity}%)</span>
            </button>
            <button
              type="button"
              className={`mode-tab ${viewMode === "heatmap" ? "active" : ""}`}
              onClick={() => setViewMode("heatmap")}
            >
              Raw Heatmap
            </button>
          </div>
        )}
      </div>

      <div className="image-viewport-container">
        {originalSrc ? (
          <div className="image-canvas-wrapper">
            <img
              key={originalSrc}
              src={viewMode === "heatmap" && heatmapSrc && !isAnalyzing ? heatmapSrc : originalSrc}
              alt="Inspection Target"
              className="canvas-image base-layer"
              onLoad={handleImageLoaded}
            />

            {viewMode === "overlay" && heatmapSrc && !isAnalyzing && (
              <img
                key={`overlay-${heatmapSrc}`}
                src={heatmapSrc}
                alt="Anomaly Heatmap Overlay"
                className="canvas-image overlay-layer"
                style={{ opacity: overlayOpacity / 100 }}
              />
            )}

            {isAnalyzing && (
              <div className="viewport-scanning-overlay">
                <div className="scanning-beam" />
                <div className="scanning-pill">
                  <span className="pulse-dot" />
                  <span>Analyzing Image Telemetry…</span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="empty-viewport">
            <UploadIllustration size={52} mode="quality" />
            <span>Select a sample above or drop an image to begin inspection.</span>
          </div>
        )}
      </div>

      {/* Viewport Footer Telemetry & Controls */}
      {originalSrc && (
        <div className="viewport-footer">
          <div className="viewport-meta">
            <span className="meta-item">
              <span className="meta-label">File</span>{" "}
              <span className="mono tabular">
                {isAnalyzing
                  ? "Processing…"
                  : (result?.filename || previewUrl?.split("/").pop() || "Input Stream")}
              </span>
            </span>
            {activeDimensions && (
              <span className="meta-item">
                <span className="meta-label">Res</span>{" "}
                <span className="mono tabular">
                  {activeDimensions.width}×{activeDimensions.height} px
                </span>
              </span>
            )}
            {!isAnalyzing && result?.processed_at && (
              <span className="meta-item">
                <span className="meta-label">Analyzed</span>{" "}
                <span className="mono tabular">
                  {formatLocalTimestamp(result.processed_at, "time")}
                </span>
              </span>
            )}
          </div>

          {heatmapSrc && !isAnalyzing && viewMode === "overlay" && (
            <div className="opacity-slider-control">
              <Sliders size={13} className="text-secondary" />
              <span>Heatmap Blend</span>
              <input
                type="range"
                min="10"
                max="100"
                value={overlayOpacity}
                onChange={(e) => setOverlayOpacity(Number(e.target.value))}
                className="opacity-slider"
                aria-label="Heatmap overlay opacity"
              />
              <span className="slider-value mono tabular">{overlayOpacity}%</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
