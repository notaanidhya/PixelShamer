import React, { useEffect } from "react";
import { X, FileText } from "lucide-react";
import ImageViewer from "./ImageViewer";
import VideoTimelineViewer from "./VideoTimelineViewer";
import DiagnosticsPanel from "./DiagnosticsPanel";
import DeepfakePanel from "./DeepfakePanel";
import VideoDeepfakePanel from "./VideoDeepfakePanel";
import MetricsMatrix from "./MetricsMatrix";

export default function DetailModal({ item, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const isVideo = item.total_frames_analyzed !== undefined || !!item.video_url;
  const isDeepfakeImage =
    !isVideo && (item.fake_confidence !== undefined || item.face_detected !== undefined);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-title" id="detail-modal-title">
            <FileText size={16} className="text-highlight" />
            <span className="serif modal-title-heading">
              {isVideo
                ? "Video Audit Inspection"
                : isDeepfakeImage
                ? "Deepfake Audit Inspection"
                : "Quality Audit Inspection"}
              :
            </span>
            <span className="modal-filename">{item.filename}</span>
            <span className="text-muted mono tabular" style={{ fontSize: "0.78rem" }}>
              #{item.id}
            </span>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="modal-body-scroll">
          <div className="grid-2col modal-grid">
            {isVideo ? (
              <>
                <VideoTimelineViewer result={item} previewUrl={null} isAnalyzing={false} />
                <VideoDeepfakePanel result={item} isAnalyzing={false} />
              </>
            ) : isDeepfakeImage ? (
              <>
                <ImageViewer result={item} previewUrl={null} isAnalyzing={false} />
                <DeepfakePanel result={item} isAnalyzing={false} />
              </>
            ) : (
              <>
                <ImageViewer result={item} previewUrl={null} isAnalyzing={false} />
                <DiagnosticsPanel result={item} isAnalyzing={false} />
              </>
            )}
          </div>

          {!isVideo && item.statistics && (
            <div style={{ marginTop: "1.5rem" }}>
              <MetricsMatrix
                statistics={item.statistics}
                pipeline={isDeepfakeImage ? "deepfake" : "quality"}
                result={item}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
