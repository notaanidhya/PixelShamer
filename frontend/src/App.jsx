import React, { useState, useEffect, useCallback } from "react";
import Header from "./components/Header";
import OverviewHome from "./components/OverviewHome";
import UploadZone from "./components/UploadZone";
import ImageViewer from "./components/ImageViewer";
import VideoTimelineViewer from "./components/VideoTimelineViewer";
import DiagnosticsPanel from "./components/DiagnosticsPanel";
import DeepfakePanel from "./components/DeepfakePanel";
import VideoDeepfakePanel from "./components/VideoDeepfakePanel";
import MetricsMatrix from "./components/MetricsMatrix";
import HistoryTable from "./components/HistoryTable";
import {
  analyzeImage,
  analyzeDeepfake,
  analyzeVideoDeepfake,
  getPresetAnalysis,
  getFileMediaType,
} from "./api/client";
import { Activity, AlertCircle, ShieldCheck, X } from "lucide-react";
import "./App.css";

const HASH_TO_TAB = {
  "#overview": "overview",
  "#workbench": "workspace",
  "#history": "history",
};

const TAB_TO_HASH = {
  overview: "#overview",
  workspace: "#workbench",
  history: "#history",
};

function getInitialTab() {
  if (typeof window === "undefined") return "overview";
  return HASH_TO_TAB[window.location.hash] || "overview";
}

export default function App() {
  const [activeTab, setActiveTab] = useState(getInitialTab);
  const [activePipeline, setActivePipeline] = useState("quality"); // "quality" | "deepfake"
  const [activeResult, setActiveResult] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [mediaType, setMediaType] = useState("image"); // "image" | "video"
  const [uploadProgress, setUploadProgress] = useState(null);

  // Sync tab selection with URL hash so browser back/forward works cleanly
  const navigateToTab = useCallback((tab) => {
    setActiveTab(tab);
    const targetHash = TAB_TO_HASH[tab] || "#overview";
    if (typeof window !== "undefined" && window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const nextTab = HASH_TO_TAB[window.location.hash] || "overview";
      setActiveTab(nextTab);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Revoke blob URLs when previewUrl changes to prevent browser memory leaks
  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handlePipelineChange = (pipeline) => {
    if (pipeline === activePipeline) return;
    setActivePipeline(pipeline);
    setActiveResult(null);
    setPreviewUrl(null);
    setErrorMsg(null);
    setMediaType("image");
    setUploadProgress(null);
  };

  const handleFileSelected = async (file) => {
    if (!file) return;
    setErrorMsg(null);
    setActiveResult(null);
    setUploadProgress(null);

    const detectedType = getFileMediaType(file);
    setMediaType(detectedType);

    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);
    setIsAnalyzing(true);

    try {
      let data;

      if (detectedType === "video") {
        if (activePipeline !== "deepfake" && activePipeline !== "video_deepfake") {
          setActivePipeline("deepfake");
        }
        data = await analyzeVideoDeepfake(file, (pct) => setUploadProgress(pct));
      } else if (activePipeline === "deepfake" || activePipeline === "video_deepfake") {
        data = await analyzeDeepfake(file);
      } else {
        data = await analyzeImage(file);
      }

      setActiveResult(data);
    } catch (err) {
      console.error("Analysis failed:", err);
      const detail = err.response?.data?.detail || err.message || "Failed to analyze file.";
      setErrorMsg(detail);
    } finally {
      setIsAnalyzing(false);
      setUploadProgress(null);
    }
  };

  const handlePresetSelected = async (preset, pipelineOverride = null) => {
    if (!preset) return;
    const targetPipeline = pipelineOverride || activePipeline;
    setErrorMsg(null);
    setActiveResult(null);
    setPreviewUrl(preset.file);
    setMediaType("image");
    setIsAnalyzing(true);
    setUploadProgress(null);

    try {
      if (targetPipeline === "deepfake" || targetPipeline === "video_deepfake") {
        const response = await fetch(preset.file);
        if (!response.ok) throw new Error(`Preset file not found: ${preset.file}`);
        const blob = await response.blob();
        const filename = preset.file.split("/").pop();
        const file = new File([blob], filename, { type: blob.type || "image/jpeg" });
        const data = await analyzeDeepfake(file);
        setActiveResult(data);
      } else {
        try {
          const data = await getPresetAnalysis(preset.id);
          setActiveResult(data);
        } catch (err) {
          console.warn("Fast preset fetch failed, falling back to direct analysis...", err);
          const response = await fetch(preset.file);
          const blob = await response.blob();
          const filename = preset.file.split("/").pop();
          const file = new File([blob], filename, { type: blob.type || "image/jpeg" });
          const data = await analyzeImage(file);
          setActiveResult(data);
        }
      }
    } catch (err) {
      console.error("Analysis failed:", err);
      const detail = err.response?.data?.detail || err.message || "Failed to load preset.";
      setErrorMsg(detail);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLaunchWorkbench = (pipeline = "quality") => {
    if (pipeline !== activePipeline) {
      handlePipelineChange(pipeline);
    }
    navigateToTab("workspace");
  };

  const handleLaunchSample = (pipeline, preset) => {
    if (pipeline !== activePipeline) {
      setActivePipeline(pipeline);
    }
    navigateToTab("workspace");
    handlePresetSelected(preset, pipeline);
  };

  // Determine which viewer and panel to show
  const isVideoResult = mediaType === "video";
  const showVideoPanel = (activePipeline === "deepfake" || activePipeline === "video_deepfake") && isVideoResult;
  const showImageDeepfakePanel = (activePipeline === "deepfake" || activePipeline === "video_deepfake") && !isVideoResult;

  return (
    <div className="app-container">
      {/* Unified Light Header Navigation & Live Health Status */}
      <Header activeTab={activeTab} onTabChange={navigateToTab} />

      <main className="main-content">
        {/* Global Error Banner */}
        {errorMsg && activeTab !== "overview" && (
          <div className="error-banner">
            <div className="error-content">
              <AlertCircle size={16} className="text-status-defective" />
              <span>{errorMsg}</span>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => setErrorMsg(null)}>
              <X size={14} />
            </button>
          </div>
        )}

        {/* Primary View Switcher */}
        {activeTab === "overview" ? (
          <OverviewHome
            onLaunchWorkbench={handleLaunchWorkbench}
            onLaunchSample={handleLaunchSample}
            onOpenHistory={() => navigateToTab("history")}
          />
        ) : activeTab === "workspace" ? (
          <div className="workspace-view">
            {/* Workbench Mode Bar — prominent, compact pipeline switcher on left */}
            <div className="workbench-topbar">
              <div className="workbench-mode-row">
                <span className="mode-label">Pipeline</span>
                <div className="pipeline-switcher" role="tablist" aria-label="Forensic Pipeline">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePipeline === "quality"}
                    className={`pipeline-btn ${activePipeline === "quality" ? "active" : ""}`}
                    onClick={() => handlePipelineChange("quality")}
                    title="Switch to Image Quality Assessment & Surface Defect Localization"
                  >
                    <Activity size={14} />
                    <span>Quality &amp; Defect</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activePipeline === "deepfake" || activePipeline === "video_deepfake"}
                    className={`pipeline-btn ${(activePipeline === "deepfake" || activePipeline === "video_deepfake") ? "active" : ""}`}
                    onClick={() => handlePipelineChange("deepfake")}
                    title="Switch to Deepfake Face Forgery Detection & Grad-CAM Analysis"
                  >
                    <ShieldCheck size={14} />
                    <span>Deepfake Detection</span>
                  </button>
                </div>
              </div>

              <div className="workbench-heading">
                <h1 className="workbench-title serif">
                  {activePipeline === "deepfake" || activePipeline === "video_deepfake"
                    ? "Deepfake Image & Video Forensics"
                    : "Quality & Defect Assessment"}
                </h1>
                <p className="workbench-subtitle">
                  {activePipeline === "deepfake" || activePipeline === "video_deepfake"
                    ? "Upload a portrait or video clip to inspect neural synthesis probability and Grad-CAM heatmaps."
                    : "Upload or paste an image to compute 22 vision metrics, defect severity, and residual heatmaps."}
                </p>
              </div>
            </div>

            {/* Upload Zone — accepts images and (in deepfake mode) videos */}
            <UploadZone
              onFileSelected={handleFileSelected}
              onPresetSelected={handlePresetSelected}
              isAnalyzing={isAnalyzing}
              activePipeline={activePipeline}
            />

            {/* Split Screen Dual Workspace */}
            <div className="grid-2col workspace-grid">
              {/* Left Column: Spatial Viewport or Video Player */}
              <div className="workspace-col-left">
                {showVideoPanel ? (
                  <VideoTimelineViewer
                    result={activeResult}
                    previewUrl={previewUrl}
                    isAnalyzing={isAnalyzing}
                    uploadProgress={uploadProgress}
                  />
                ) : (
                  <ImageViewer
                    result={activeResult}
                    previewUrl={previewUrl}
                    isAnalyzing={isAnalyzing}
                  />
                )}
              </div>

              {/* Right Column: Telemetry Panel */}
              <div className="workspace-col-right">
                {showVideoPanel ? (
                  <VideoDeepfakePanel result={activeResult} isAnalyzing={isAnalyzing} />
                ) : showImageDeepfakePanel ? (
                  <DeepfakePanel result={activeResult} isAnalyzing={isAnalyzing} />
                ) : (
                  <DiagnosticsPanel result={activeResult} isAnalyzing={isAnalyzing} />
                )}
              </div>
            </div>

            {/* Bottom: Metrics Matrix (image results only — video has its own timeline) */}
            {!isVideoResult && activeResult && activeResult.statistics && (
              <div className="metrics-matrix-wrapper">
                <MetricsMatrix
                  statistics={activeResult.statistics}
                  pipeline={activePipeline}
                  result={activeResult}
                />
              </div>
            )}
          </div>
        ) : (
          <HistoryTable activePipeline={activePipeline} onPipelineChange={setActivePipeline} />
        )}
      </main>
    </div>
  );
}
