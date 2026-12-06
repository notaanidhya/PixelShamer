import React, { useState, useRef, useCallback } from "react";
import { Play, Pause, Film, Eye, Layers } from "lucide-react";
import { getAssetUrl, formatLocalTimestamp } from "../api/client";
import { UploadIllustration, VerdictGlyph } from "./ThemeIcons";

/**
 * VideoTimelineViewer
 * Shows the uploaded video with an interactive 16-frame anomaly timeline beneath it.
 * Clicking any timeline bar seeks the video to that frame's timestamp.
 * Shows the Grad-CAM heatmap when the peak anomaly frame is selected.
 */
export default function VideoTimelineViewer({ result, previewUrl, isAnalyzing, uploadProgress }) {
  const videoRef = useRef(null);
  const [playbackState, setPlaybackState] = useState({ resultId: null, isPlaying: false, currentTime: 0, duration: 0 });
  const [selectionState, setSelectionState] = useState({ resultId: null, frameIdx: null, showHeatmap: false });

  const currentResultId = result?.id ?? null;
  const videoSrc = result?.video_url ? getAssetUrl(result.video_url) : previewUrl;
  const heatmapSrc = result?.heatmap_url ? getAssetUrl(result.heatmap_url) : null;
  const timeline = result?.timeline || [];
  const peakIdx = timeline.findIndex((f) => f.is_peak_anomaly);

  const isCurrentSelection = selectionState.resultId === currentResultId;
  const selectedFrameIdx = isCurrentSelection
    ? selectionState.frameIdx
    : (peakIdx >= 0 ? peakIdx : null);
  const showHeatmap = isCurrentSelection ? selectionState.showHeatmap : false;

  const isCurrentPlayback = playbackState.resultId === currentResultId;
  const isPlaying = isCurrentPlayback ? playbackState.isPlaying : false;
  const currentTime = isCurrentPlayback ? playbackState.currentTime : 0;
  const duration = isCurrentPlayback ? playbackState.duration : 0;

  const setShowHeatmapForResult = (updater) => {
    setSelectionState((prev) => {
      const baseIdx = prev.resultId === currentResultId ? prev.frameIdx : (peakIdx >= 0 ? peakIdx : null);
      const baseShow = prev.resultId === currentResultId ? prev.showHeatmap : false;
      const nextShow = typeof updater === "function" ? updater(baseShow) : updater;
      return { resultId: currentResultId, frameIdx: baseIdx, showHeatmap: nextShow };
    });
  };

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setPlaybackState((prev) => ({ ...prev, resultId: currentResultId, isPlaying: true }));
          })
          .catch((err) => {
            console.warn("Video play aborted or failed:", err);
            setPlaybackState((prev) => ({ ...prev, resultId: currentResultId, isPlaying: false }));
          });
      }
    } else {
      videoRef.current.pause();
      setPlaybackState((prev) => ({ ...prev, resultId: currentResultId, isPlaying: false }));
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const t = videoRef.current.currentTime;
    setPlaybackState((prev) => ({ ...prev, resultId: currentResultId, currentTime: t }));
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    const d = videoRef.current.duration;
    setPlaybackState({
      resultId: currentResultId,
      isPlaying: false,
      currentTime: 0,
      duration: d,
    });
  };

  const handleFrameClick = useCallback((frame, idx) => {
    setSelectionState((prev) => ({
      resultId: currentResultId,
      frameIdx: idx,
      showHeatmap: prev.resultId === currentResultId ? prev.showHeatmap : false,
    }));
    if (videoRef.current && frame.timestamp_sec != null) {
      videoRef.current.currentTime = frame.timestamp_sec;
      setPlaybackState((prev) => ({ ...prev, resultId: currentResultId, currentTime: frame.timestamp_sec }));
    }
  }, [currentResultId]);

  const formatTime = (s) => {
    if (!s && s !== 0) return "—";
    const min = Math.floor(s / 60);
    const sec = (s % 60).toFixed(1).padStart(4, "0");
    return `${min}:${sec}`;
  };

  const getBarColor = (prob) => {
    if (prob >= 0.65) return "var(--status-defective)";
    if (prob >= 0.40) return "var(--status-degraded)";
    return "var(--status-acceptable)";
  };

  const selectedFrame = selectedFrameIdx !== null ? timeline[selectedFrameIdx] : null;

  return (
    <div className="workbench-panel image-viewer-panel" id="tour-viewport">
      <div className="panel-header">
        <div className="panel-title">
          <Film size={15} />
          <span>Video Forensic Inspection Viewport</span>
        </div>

        {/* Heatmap toggle — only when a peak frame with heatmap is selected */}
        {heatmapSrc && selectedFrameIdx === peakIdx && !isAnalyzing && (
          <div className="view-mode-tabs">
            <button
              type="button"
              className={`mode-tab ${!showHeatmap ? "active" : ""}`}
              onClick={() => setShowHeatmapForResult(false)}
            >
              <Play size={12} />
              <span>Video</span>
            </button>
            <button
              type="button"
              className={`mode-tab ${showHeatmap ? "active" : ""}`}
              onClick={() => setShowHeatmapForResult(true)}
            >
              <Eye size={12} />
              <span>Peak Frame Heatmap</span>
            </button>
          </div>
        )}
      </div>

      <div className="image-viewport-container">
        {isAnalyzing ? (
          <div className="empty-viewport">
            <UploadIllustration size={56} mode="deepfake" />
            {uploadProgress != null && uploadProgress < 100 ? (
              <>
                <span>Uploading video… <span className="mono tabular">{uploadProgress}%</span></span>
                <div className="upload-progress-track">
                  <div className="upload-progress-fill" style={{ width: `${uploadProgress}%` }} />
                </div>
              </>
            ) : (
              <span className="text-highlight font-semibold">
                Running Spatio-Temporal Neural Inference…
              </span>
            )}
          </div>
        ) : videoSrc && !showHeatmap ? (
          <div className="image-canvas-wrapper video-canvas-wrapper">
            <video
              ref={videoRef}
              src={videoSrc}
              className="canvas-image base-layer video-element"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={() => setPlaybackState((prev) => ({ ...prev, resultId: currentResultId, isPlaying: false }))}
              onClick={handlePlayPause}
              playsInline
            />
            {!isPlaying && (
              <div className="video-play-overlay" onClick={handlePlayPause}>
                <div className="video-play-circle">
                  <Play size={20} />
                </div>
              </div>
            )}
          </div>
        ) : videoSrc && showHeatmap && heatmapSrc ? (
          <div className="image-canvas-wrapper">
            <img
              src={heatmapSrc}
              alt="Peak Anomaly Frame — Grad-CAM Heatmap"
              className="canvas-image base-layer video-element"
            />
          </div>
        ) : (
          <div className="empty-viewport">
            <UploadIllustration size={56} mode="deepfake" />
            <span>Drop a video clip or portrait above to begin forensic inspection.</span>
          </div>
        )}
      </div>

      {/* Frame Anomaly Timeline Chart */}
      {!isAnalyzing && timeline.length > 0 && (
        <div className="timeline-section">
          {duration > 0 && (
            <div className="timeline-playback-row">
              <button
                type="button"
                className="timeline-playpause-btn"
                onClick={handlePlayPause}
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? <Pause size={13} /> : <Play size={13} />}
              </button>
              <div
                className="timeline-seek-track"
                onClick={(e) => {
                  if (!videoRef.current) return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const ratio = (e.clientX - rect.left) / rect.width;
                  videoRef.current.currentTime = ratio * duration;
                }}
              >
                <div
                  className="timeline-seek-fill"
                  style={{ width: `${(currentTime / duration) * 100}%` }}
                />
              </div>
              <span className="timeline-time-readout mono tabular">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
          )}

          <div className="timeline-chart-header">
            <span className="timeline-chart-label">
              <Layers size={13} className="text-muted" />
              <span>Frame-by-Frame Anomaly Timeline — click a bar to seek</span>
            </span>
            {peakIdx >= 0 && (
              <span className="timeline-peak-hint mono tabular">
                <VerdictGlyph variant="peak" size={16} />
                <span>Peak @ {formatTime(timeline[peakIdx]?.timestamp_sec)}</span>
              </span>
            )}
          </div>

          <div className="timeline-bars-row">
            {timeline.map((frame, idx) => {
              const isSelected = selectedFrameIdx === idx;
              const isPeak = frame.is_peak_anomaly;
              const barH = Math.max(10, Math.round(frame.fake_probability * 70));
              const barColor = getBarColor(frame.fake_probability);

              return (
                <div
                  key={idx}
                  className={`timeline-bar-col ${isSelected ? "selected" : ""}`}
                  onClick={() => handleFrameClick(frame, idx)}
                  title={`Frame ${idx + 1} @ ${formatTime(frame.timestamp_sec)} — ${(frame.fake_probability * 100).toFixed(1)}% fake`}
                >
                  {isPeak && (
                    <span className="timeline-peak-marker">
                      <VerdictGlyph variant="peak" size={13} />
                    </span>
                  )}
                  <div
                    className={`timeline-bar ${isPeak ? "timeline-bar-peak" : ""} ${isSelected ? "timeline-bar-selected" : ""}`}
                    style={{
                      height: `${barH}px`,
                      background: barColor,
                      opacity: isSelected ? 1 : 0.72,
                    }}
                  />
                  <span className="timeline-bar-label mono tabular">{idx + 1}</span>
                </div>
              );
            })}
          </div>

          {selectedFrame && (
            <div className="timeline-frame-detail">
              <span className="timeline-frame-summary">
                <span className="mono tabular">
                  Frame {selectedFrame.frame_index + 1} · {formatTime(selectedFrame.timestamp_sec)}
                </span>
                <span className="flow-dot">·</span>
                <span className="mono tabular font-bold" style={{ color: getBarColor(selectedFrame.fake_probability) }}>
                  {(selectedFrame.fake_probability * 100).toFixed(1)}% forgery confidence
                </span>
                {selectedFrame.is_peak_anomaly && (
                  <span className="timeline-peak-badge">
                    <VerdictGlyph variant="peak" size={15} />
                    <span>Peak Anomaly</span>
                  </span>
                )}
              </span>
              {heatmapSrc && selectedFrame.is_peak_anomaly && (
                <button
                  type="button"
                  className="timeline-heatmap-btn"
                  onClick={() => setShowHeatmapForResult((v) => !v)}
                >
                  {showHeatmap ? <Film size={12} /> : <Eye size={12} />}
                  <span>{showHeatmap ? "Back to Video" : "View Grad-CAM Heatmap"}</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Footer metadata */}
      {(videoSrc || result) && !isAnalyzing && (
        <div className="viewport-footer">
          <div className="viewport-meta">
            <span className="meta-item">
              <span className="meta-label">File</span>{" "}
              <span className="mono tabular">{result?.filename || "Video Input"}</span>
            </span>
            {result?.duration_seconds > 0 && (
              <span className="meta-item">
                <span className="meta-label">Duration</span>{" "}
                <span className="mono tabular">{result.duration_seconds.toFixed(1)}s</span>
              </span>
            )}
            {result?.total_frames_analyzed && (
              <span className="meta-item">
                <span className="meta-label">Frames</span>{" "}
                <span className="mono tabular">{result.total_frames_analyzed} sampled</span>
              </span>
            )}
            {result?.processed_at && (
              <span className="meta-item">
                <span className="meta-label">Analyzed</span>{" "}
                <span className="mono tabular">{formatLocalTimestamp(result.processed_at, "time")}</span>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
