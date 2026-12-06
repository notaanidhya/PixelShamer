import React, { useState, useEffect, useCallback } from "react";
import {
  Search,
  Trash2,
  Eye,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  User,
  Globe,
  ShieldCheck,
  Activity,
  Film,
} from "lucide-react";
import {
  getResults,
  deleteResult,
  getDeepfakeResults,
  deleteDeepfakeResult,
  getVideoDeepfakeResults,
  deleteVideoDeepfakeResult,
  getAssetUrl,
  formatLocalTimestamp,
} from "../api/client";
import DetailModal from "./DetailModal";
import { VerdictGlyph } from "./ThemeIcons";

const QUALITY_FILTER_TABS = ["ALL", "ACCEPTABLE", "DEGRADED", "DEFECTIVE"];
const DEEPFAKE_FILTER_TABS = ["ALL", "AUTHENTIC", "SUSPICIOUS", "LIKELY_FAKE"];
const VIDEO_FILTER_TABS = ["ALL", "AUTHENTIC", "SUSPICIOUS", "LIKELY_FAKE"];

export default function HistoryTable({ activePipeline = "quality", onPipelineChange }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [filterLabel, setFilterLabel] = useState("ALL");
  const [scope, setScope] = useState("session"); // "session" or "global"
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [prevPipeline, setPrevPipeline] = useState(activePipeline);

  if (activePipeline !== prevPipeline) {
    setPrevPipeline(activePipeline);
    setPage(1);
    setFilterLabel("ALL");
  }

  const filterTabs =
    activePipeline === "video_deepfake"
      ? VIDEO_FILTER_TABS
      : activePipeline === "deepfake"
      ? DEEPFAKE_FILTER_TABS
      : QUALITY_FILTER_TABS;

  const fetchHistory = useCallback(async () => {
    setIsLoading(true);
    try {
      let data;
      if (activePipeline === "video_deepfake") {
        data = await getVideoDeepfakeResults(page, limit, filterLabel, scope);
      } else if (activePipeline === "deepfake") {
        data = await getDeepfakeResults(page, limit, filterLabel, scope);
      } else {
        data = await getResults(page, limit, filterLabel, scope);
      }
      setItems(data.items || []);
      setTotal(data.total || 0);
      setTotalPages(data.pages || 1);
    } catch (err) {
      console.error("Failed to fetch history:", err);
    } finally {
      setIsLoading(false);
    }
  }, [page, limit, filterLabel, scope, activePipeline]);

  useEffect(() => {
    let ignore = false;
    const run = async () => {
      setIsLoading(true);
      try {
        let data;
        if (activePipeline === "video_deepfake") {
          data = await getVideoDeepfakeResults(page, limit, filterLabel, scope);
        } else if (activePipeline === "deepfake") {
          data = await getDeepfakeResults(page, limit, filterLabel, scope);
        } else {
          data = await getResults(page, limit, filterLabel, scope);
        }
        if (ignore) return;
        setItems(data.items || []);
        setTotal(data.total || 0);
        setTotalPages(data.pages || 1);
      } catch (err) {
        console.error("Failed to fetch history:", err);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };
    run();
    return () => {
      ignore = true;
    };
  }, [page, limit, filterLabel, scope, activePipeline]);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm(`Delete analysis record #${id}?`)) return;
    try {
      setDeletingId(id);
      if (activePipeline === "video_deepfake") {
        await deleteVideoDeepfakeResult(id);
      } else if (activePipeline === "deepfake") {
        await deleteDeepfakeResult(id);
      } else {
        await deleteResult(id);
      }
      setItems((prev) => prev.filter((it) => it.id !== id));
      setTotal((prev) => Math.max(0, prev - 1));
    } catch {
      alert("Failed to delete record.");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredItems = items.filter((it) =>
    it.filename.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatClassification = (raw) => {
    if (!raw) return "UNKNOWN";
    return raw.replace(/_/g, " ");
  };

  return (
    <div className="history-section" id="tour-history-table">
      <div className="history-page-header">
        <div>
          <h1 className="workbench-title serif">Audit History</h1>
          <p className="workbench-subtitle">
            Browse quality and deepfake inspection records for your session or the global benchmark feed.
          </p>
        </div>

        {/* Scope Selector & Search */}
        <div className="history-search-group">
          <div className="search-input-box">
            <Search size={14} className="text-muted" />
            <input
              type="text"
              placeholder="Filter by filename…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={fetchHistory} disabled={isLoading}>
            <RefreshCw size={14} className={isLoading ? "spin" : ""} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      <div className="workbench-panel history-panel">
        {/* Two-Part Uncluttered Controls Bar */}
        <div className="history-controls-bar">
          <div className="history-controls-left">
            {onPipelineChange && (
              <div className="pipeline-switcher" role="tablist" aria-label="History Pipeline">
                <button
                  type="button"
                  className={`pipeline-btn ${activePipeline === "quality" ? "active" : ""}`}
                  onClick={() => onPipelineChange("quality")}
                >
                  <Activity size={13} />
                  <span>Quality</span>
                </button>
                <button
                  type="button"
                  className={`pipeline-btn ${activePipeline === "deepfake" ? "active" : ""}`}
                  onClick={() => onPipelineChange("deepfake")}
                >
                  <ShieldCheck size={13} />
                  <span>Image Deepfake</span>
                </button>
                <button
                  type="button"
                  className={`pipeline-btn ${activePipeline === "video_deepfake" ? "active" : ""}`}
                  onClick={() => onPipelineChange("video_deepfake")}
                >
                  <Film size={13} />
                  <span>Video Forensics</span>
                </button>
              </div>
            )}

            {/* Scope Selector: My Session vs Global Feed */}
            <div className="scope-switcher" role="group" aria-label="Record Scope">
              <button
                type="button"
                className={`scope-btn ${scope === "session" ? "active" : ""}`}
                onClick={() => {
                  setScope("session");
                  setPage(1);
                }}
                title="Filter records created in your current browser session"
              >
                <User size={13} />
                <span>My Session</span>
              </button>
              <button
                type="button"
                className={`scope-btn ${scope === "global" ? "active" : ""}`}
                onClick={() => {
                  setScope("global");
                  setPage(1);
                }}
                title="Show all benchmark & historical records across all sessions"
              >
                <Globe size={13} />
                <span>Global Feed</span>
              </button>
            </div>
          </div>

          {/* Underlined Editorial Status Filter Tabs */}
          <div className="filter-tabs-group">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`filter-tab ${filterLabel === tab ? "active" : ""}`}
                onClick={() => {
                  setFilterLabel(tab);
                  setPage(1);
                }}
              >
                {formatClassification(tab)}
              </button>
            ))}
          </div>
        </div>

        {/* Data Table */}
        <div className="table-responsive">
          <table className="audit-table">
            <thead>
              <tr>
                <th style={{ width: "84px" }}>Preview</th>
                <th>Record &amp; Filename</th>
                <th>
                  {activePipeline === "video_deepfake"
                    ? "Forgery Score"
                    : activePipeline === "deepfake"
                    ? "Fake Confidence"
                    : "Quality Score"}
                </th>
                <th>Classification</th>
                <th>
                  {activePipeline === "video_deepfake"
                    ? "Duration / Frames"
                    : activePipeline === "deepfake"
                    ? "Face Status"
                    : "Detected Issues"}
                </th>
                <th>Timestamp</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading && items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="table-empty-cell">
                    <RefreshCw size={22} className="spin text-highlight" style={{ margin: "0 auto 0.65rem" }} />
                    <div>Loading historical records…</div>
                  </td>
                </tr>
              ) : filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={7} className="table-empty-cell">
                    <AlertCircle size={22} className="text-muted" style={{ margin: "0 auto 0.65rem" }} />
                    <div>No analysis records found matching current criteria.</div>
                  </td>
                </tr>
              ) : (
                filteredItems.map((row) => {
                  const statusValue =
                    activePipeline === "deepfake" || activePipeline === "video_deepfake"
                      ? row.verdict
                      : row.quality_label;

                  return (
                    <tr key={row.id} onClick={() => setSelectedItem(row)} className="clickable-row">
                      <td>
                        <div className="table-thumb-box">
                          {activePipeline === "video_deepfake" ? (
                            <div className="table-video-thumb">
                              <Film size={20} className="text-highlight" />
                            </div>
                          ) : (
                            <img
                              src={getAssetUrl(row.image_url)}
                              alt={row.filename}
                              className="table-thumb"
                              loading="lazy"
                            />
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="filename-cell">
                          <span className="file-name">{row.filename}</span>
                          <span className="file-id mono tabular">ID #{row.id}</span>
                        </div>
                      </td>
                      <td>
                        <span className="table-score-val mono tabular">
                          {activePipeline === "deepfake" || activePipeline === "video_deepfake"
                            ? `${(row.fake_confidence * 100).toFixed(1)}%`
                            : row.quality_score?.toFixed(1) ?? "—"}
                        </span>
                      </td>
                      <td>
                        <span className={`status-tag ${statusValue?.toLowerCase() || "unknown"}`}>
                          <VerdictGlyph variant={statusValue || "neutral"} size={15} />
                          <span>{formatClassification(statusValue)}</span>
                        </span>
                      </td>
                      <td>
                        {activePipeline === "video_deepfake" ? (
                          <span className="mono tabular text-secondary">
                            {row.duration_seconds?.toFixed(1)}s / {row.total_frames_analyzed} frames
                          </span>
                        ) : activePipeline === "deepfake" ? (
                          <span className={row.face_detected ? "text-status-acceptable font-semibold" : "text-muted"}>
                            {row.face_detected ? "Localized" : "Not Found"}
                          </span>
                        ) : (
                          <div className="table-issues-chips">
                            {row.issues && row.issues.length > 0 ? (
                              row.issues.map((iss, i) => (
                                <span key={i} className="issue-micro-chip">
                                  {iss.type}{" "}
                                  <span className="mono tabular">
                                    ({Math.round(iss.confidence * 100)}%)
                                  </span>
                                </span>
                              ))
                            ) : (
                              <span className="text-muted">None (Clean)</span>
                            )}
                          </div>
                        )}
                      </td>
                      <td>
                        <span className="text-secondary mono tabular" style={{ fontSize: "0.78rem" }}>
                          {row.processed_at ? formatLocalTimestamp(row.processed_at, "full") : "—"}
                        </span>
                      </td>
                      <td style={{ textAlign: "right" }}>
                        <div className="table-action-btns">
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedItem(row);
                            }}
                            title="Inspect Detailed Diagnostics"
                          >
                            <Eye size={13} />
                            <span>Inspect</span>
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={(e) => handleDelete(row.id, e)}
                            disabled={deletingId === row.id}
                            title="Delete Record"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="table-pagination-footer">
          <span className="pagination-count">
            Showing <span className="mono tabular font-semibold">{filteredItems.length}</span> of{" "}
            <span className="mono tabular font-semibold">{total}</span> total records
          </span>
          <div className="pagination-btns">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={page <= 1 || isLoading}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft size={14} />
              <span>Previous</span>
            </button>
            <span className="page-indicator mono tabular">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={page >= totalPages || isLoading}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              <span>Next</span>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Full Detail Modal */}
      {selectedItem && (
        <DetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  );
}
