import React from "react";

/**
 * Custom Warm Editorial Iconography, Expressive Palette Emoji Stamps,
 * and Vector Instrument Schematics.
 * Palette: Parchment (#F4E9D7), Almond (#FBF3E6), Sand (#EADCC6),
 * Espresso (#332924), Burnt Terracotta (#D95D24), Aegean Teal (#1F7A8C),
 * Ochre (#D99B26), Moss (#2E6F40).
 */

export function BrandEmblem({ size = 34, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Offset tactile print shadow */}
      <rect x="4" y="4" width="33" height="33" rx="7" fill="#EADCC6" />
      <rect
        x="2"
        y="2"
        width="33"
        height="33"
        rx="7"
        fill="#FBF3E6"
        stroke="#332924"
        strokeWidth="2"
      />
      <path
        d="M9.5 14V9.5H14M23 9.5H27.5V14M27.5 23V27.5H23M14 27.5H9.5V23"
        stroke="#332924"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18.5" cy="18.5" r="5.5" fill="#D95D24" />
      <circle cx="18.5" cy="18.5" r="2.2" fill="#FBF3E6" />
      <circle cx="26.5" cy="10.5" r="2" fill="#1F7A8C" />
    </svg>
  );
}

export function QualityPipelineIcon({ size = 44, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Offset paper block */}
      <rect x="6" y="7" width="36" height="36" rx="9" fill="#EADCC6" />
      <rect
        x="4"
        y="5"
        width="36"
        height="36"
        rx="9"
        fill="#FBF3E6"
        stroke="#332924"
        strokeWidth="1.9"
      />
      {/* 3x3 micro pixel grid */}
      <rect x="11" y="12" width="6" height="6" rx="1" fill="#F4E9D7" stroke="#332924" strokeWidth="1.2" />
      <rect x="19" y="12" width="6" height="6" rx="1" fill="#D99B26" fillOpacity="0.45" stroke="#332924" strokeWidth="1.2" />
      <rect x="11" y="20" width="6" height="6" rx="1" fill="#1F7A8C" fillOpacity="0.3" stroke="#332924" strokeWidth="1.2" />
      <rect x="19" y="20" width="6" height="6" rx="1" fill="#D95D24" stroke="#332924" strokeWidth="1.2" />
      {/* Magnifier loupe */}
      <circle cx="28" cy="28" r="8" fill="#FBF3E6" fillOpacity="0.88" stroke="#1F7A8C" strokeWidth="2.1" />
      <circle cx="28" cy="28" r="3" fill="#D95D24" />
      <path d="M33.8 33.8L38.5 38.5" stroke="#332924" strokeWidth="2.5" strokeLinecap="round" />
      {/* Playful corner ticks */}
      <path d="M31 11L33 9M34 14L36.5 13.5" stroke="#D95D24" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function DeepfakePipelineIcon({ size = 44, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="7" width="36" height="36" rx="9" fill="#EADCC6" />
      <rect
        x="4"
        y="5"
        width="36"
        height="36"
        rx="9"
        fill="#FBF3E6"
        stroke="#332924"
        strokeWidth="1.9"
      />
      {/* Split Face Stamp: left natural cream, right synthetic teal mesh */}
      <path
        d="M22 12C15.9 12 11 16.9 11 23C11 29.1 15.9 34 22 34V12Z"
        fill="#F6E2BE"
        stroke="#332924"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M22 12C28.1 12 33 16.9 33 23C33 29.1 28.1 34 22 34V12Z"
        fill="#1F7A8C"
        fillOpacity="0.2"
        stroke="#1F7A8C"
        strokeWidth="1.7"
        strokeDasharray="3 2"
        strokeLinejoin="round"
      />
      {/* Left natural eye & calm mouth */}
      <circle cx="17" cy="21" r="1.6" fill="#332924" />
      <path d="M16.5 26.5C18 28 20 28.4 22 28.4" stroke="#332924" strokeWidth="1.7" strokeLinecap="round" />
      {/* Right synthetic pixel eye & scan line */}
      <rect x="25.5" y="19.5" width="3.4" height="3.4" rx="0.6" fill="#D95D24" />
      <path d="M22 28.4C24.4 28.4 26.5 27.6 27.8 26.2" stroke="#D95D24" strokeWidth="1.7" strokeLinecap="round" strokeDasharray="2 2" />
      {/* Center forensic divider */}
      <line x1="22" y1="9.5" x2="22" y2="36.5" stroke="#D95D24" strokeWidth="1.6" />
    </svg>
  );
}

/**
 * Custom Expressive Palette Emoji Stamps
 * Used for verdicts, timeline anomalies, and platform highlights.
 */
export function VerdictGlyph({ variant = "acceptable", size = 22, className = "" }) {
  const key = String(variant || "").toLowerCase();

  if (key === "acceptable" || key === "authentic" || key === "nominal") {
    return (
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <circle cx="15" cy="15" r="10.5" fill="#8FB486" fillOpacity="0.45" />
        <circle cx="13.5" cy="13.5" r="10.5" fill="#DCEBD7" stroke="#2E6F40" strokeWidth="1.8" />
        {/* Expressive happy eyes & warm smile */}
        <path d="M9.5 11.8C10 10.6 11.2 10.6 11.7 11.8" stroke="#332924" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M15.3 11.8C15.8 10.6 17 10.6 17.5 11.8" stroke="#332924" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M10 15.8C11.4 17.8 15.6 17.8 17 15.8" stroke="#2E6F40" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="21.5" cy="6.5" r="2.2" fill="#D99B26" />
      </svg>
    );
  }

  if (key === "degraded" || key === "suspicious" || key === "warning") {
    return (
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <circle cx="15" cy="15" r="10.5" fill="#DDA853" fillOpacity="0.4" />
        <circle cx="13.5" cy="13.5" r="10.5" fill="#F6E2BE" stroke="#B4690E" strokeWidth="1.8" />
        {/* Detective monocle emoji */}
        <circle cx="10.2" cy="12" r="1.4" fill="#332924" />
        <circle cx="16.8" cy="12" r="3" fill="#FBF3E6" stroke="#1F7A8C" strokeWidth="1.6" />
        <circle cx="16.8" cy="12" r="1.1" fill="#332924" />
        <path d="M10 17.2C11.8 16.3 15 17.6 16.8 16.7" stroke="#8F5108" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (key === "defective" || key === "likely_fake" || key === "fake") {
    return (
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <rect x="4.5" y="4.5" width="21" height="21" rx="7" fill="#DC8C81" fillOpacity="0.45" />
        <rect x="3" y="3" width="21" height="21" rx="7" fill="#F6D8D1" stroke="#C23B2B" strokeWidth="1.8" />
        {/* Glitched X-eye alert emoji */}
        <path d="M8.5 9.8L11.5 12.8M11.5 9.8L8.5 12.8" stroke="#C23B2B" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M15.5 9.8L18.5 12.8M18.5 9.8L15.5 12.8" stroke="#332924" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M9.5 17.5L11.5 15.8L13.5 17.5L15.5 15.8L17.5 17.5" stroke="#C23B2B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key === "peak") {
    return (
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <path
          d="M14 2.5L17.2 8.2L23.6 7.4L20.4 13.2L25.2 17.6L19.1 19.6L19.4 25.8L13.8 22.1L8.1 25.5L8.7 19.4L2.8 17L7.8 12.7L4.8 7L11.1 8.1L14 2.5Z"
          fill="#F6E2BE"
          stroke="#D95D24"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M14.8 8.5L10.8 14.5H14L13.2 19.5L17.2 13.5H14L14.8 8.5Z" fill="#D95D24" />
      </svg>
    );
  }

  if (key === "insight" || key === "gradcam") {
    return (
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
        <rect x="4" y="4" width="21" height="21" rx="6" fill="#1F7A8C" fillOpacity="0.2" />
        <rect x="2.5" y="2.5" width="21" height="21" rx="6" fill="#FBF3E6" stroke="#1F7A8C" strokeWidth="1.8" />
        {/* Thermal detective eye */}
        <path
          d="M6.5 13C8.4 9.7 10.6 8.3 13 8.3C15.4 8.3 17.6 9.7 19.5 13C17.6 16.3 15.4 17.7 13 17.7C10.6 17.7 8.4 16.3 6.5 13Z"
          fill="#F4E9D7"
          stroke="#332924"
          strokeWidth="1.7"
        />
        <circle cx="13" cy="13" r="3" fill="#D95D24" />
        <circle cx="13" cy="13" r="1.1" fill="#FBF3E6" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <circle cx="13.5" cy="13.5" r="10.5" fill="#EADCC6" stroke="#86776D" strokeWidth="1.8" />
      <circle cx="10.5" cy="11.5" r="1.3" fill="#332924" />
      <circle cx="16.5" cy="11.5" r="1.3" fill="#332924" />
      <path d="M10.5 16.5H16.5" stroke="#5E5149" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function UploadIllustration({ size = 58, mode = "quality", className = "" }) {
  const isDeepfake = mode === "deepfake";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="7" y="9" width="46" height="46" rx="12" fill="#EADCC6" />
      <rect x="5" y="7" width="46" height="46" rx="12" fill="#FBF3E6" stroke="#332924" strokeWidth="1.9" />
      <rect x="12" y="15" width="26" height="21" rx="4" fill="#F4E9D7" stroke="#332924" strokeWidth="1.7" />
      <circle cx="19" cy="22" r="2.3" fill="#D99B26" />
      <path
        d="M14 32L20.5 25.5L25.5 30L30 26L36 32"
        stroke="#1F7A8C"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {isDeepfake ? (
        <g>
          <rect x="26" y="25" width="21" height="18" rx="4" fill="#FBF3E6" stroke="#D95D24" strokeWidth="1.8" />
          <path d="M34 30.2L40.5 34L34 37.8V30.2Z" fill="#D95D24" />
        </g>
      ) : (
        <g>
          <circle cx="38" cy="36" r="9.5" fill="#FBF3E6" stroke="#D95D24" strokeWidth="1.9" />
          <path
            d="M38 39.5V32.5M38 32.5L35 35.5M38 32.5L41 35.5"
            stroke="#332924"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      )}
    </svg>
  );
}

export function MetricCategoryGlyph({ category = "sharpness", size = 20, className = "" }) {
  switch (category) {
    case "exposure":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#F6E2BE" stroke="#332924" strokeWidth="1.4" />
          <circle cx="12" cy="12" r="4" fill="#D99B26" stroke="#332924" strokeWidth="1.4" />
          <path d="M12 5V6.5M12 17.5V19M5 12H6.5M17.5 12H19" stroke="#D95D24" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "noise":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#EADCC6" stroke="#332924" strokeWidth="1.4" />
          <path d="M5.5 14L8.5 9.5L12 15L15.5 9.5L18.5 13.5" stroke="#1F7A8C" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="15.5" cy="9.5" r="1.5" fill="#D95D24" />
        </svg>
      );
    case "color":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#FBF3E6" stroke="#332924" strokeWidth="1.4" />
          <rect x="6" y="6.5" width="5" height="5" rx="1" fill="#D95D24" />
          <rect x="13" y="6.5" width="5" height="5" rx="1" fill="#1F7A8C" />
          <rect x="6" y="13" width="5" height="5" rx="1" fill="#D99B26" />
          <rect x="13" y="13" width="5" height="5" rx="1" fill="#2E6F40" />
        </svg>
      );
    case "deepfake":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#DCEBD7" stroke="#332924" strokeWidth="1.4" />
          <path d="M12 6L17.5 8.3V12.5C17.5 15.6 15.1 18 12 19C8.9 18 6.5 15.6 6.5 12.5V8.3L12 6Z" fill="#FBF3E6" stroke="#1F7A8C" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="2" fill="#D95D24" />
        </svg>
      );
    case "sharpness":
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#FBF3E6" stroke="#332924" strokeWidth="1.4" />
          <path d="M7 10V7H10M14 7H17V10M17 14V17H14M10 17H7V14" stroke="#332924" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="2.3" fill="#D95D24" />
        </svg>
      );
  }
}

export function ScribbleArrow({ className = "" }) {
  return (
    <svg width="26" height="18" viewBox="0 0 44 30" fill="none" className={className} aria-hidden="true">
      <path
        d="M 36 26 C 28 23, 18 16, 8 8 C 6 6, 4 6, 2 7"
        stroke="#D95D24"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M 11 3 L 2 7 L 6 15"
        stroke="#D95D24"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 36 26 C 39 28, 42 27, 41 23 C 39 20, 35 22, 37 26"
        stroke="#D99B26"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Hand-crafted technical instrument schematics for OverviewHome
 */
export function QualitySchematic() {
  const gridLines = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg
      className="schematic-svg"
      viewBox="0 0 460 132"
      fill="none"
      role="img"
      aria-label="8x8 pixel inspection grid and optical defect reticle schematic"
    >
      {/* Left: 6x6 Pixel Matrix */}
      <g transform="translate(18, 14)">
        <rect x="0" y="0" width="90" height="90" fill="#FBF3E6" stroke="#B09E84" strokeWidth="1" />
        {gridLines.map((i) => (
          <g key={i}>
            <line x1={i * 15} y1="0" x2={i * 15} y2="90" stroke="#D5C5AC" strokeWidth="0.75" />
            <line x1="0" y1={i * 15} x2="90" y2={i * 15} stroke="#D5C5AC" strokeWidth="0.75" />
          </g>
        ))}
        <rect x="15" y="15" width="15" height="15" fill="#332924" fillOpacity="0.06" />
        <rect x="60" y="60" width="15" height="15" fill="#1F7A8C" fillOpacity="0.14" />
        {/* Defect Cluster */}
        <rect x="30" y="30" width="15" height="15" fill="#D95D24" fillOpacity="0.75" />
        <rect x="45" y="30" width="15" height="15" fill="#D99B26" fillOpacity="0.55" />
        <rect x="30" y="45" width="15" height="15" fill="#D95D24" fillOpacity="0.45" />
        <rect x="45" y="45" width="15" height="15" fill="#D95D24" fillOpacity="0.88" />
        {/* Precision Reticle */}
        <g transform="translate(45, 45)">
          <circle cx="0" cy="0" r="15" stroke="#332924" strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx="0" cy="0" r="2.2" fill="#D95D24" />
          <line x1="-21" y1="0" x2="-8" y2="0" stroke="#332924" strokeWidth="1.2" />
          <line x1="8" y1="0" x2="21" y2="0" stroke="#332924" strokeWidth="1.2" />
          <line x1="0" y1="-21" x2="0" y2="-8" stroke="#332924" strokeWidth="1.2" />
          <line x1="0" y1="8" x2="0" y2="21" stroke="#332924" strokeWidth="1.2" />
        </g>
      </g>

      {/* Right: Signal Telemetry Readout */}
      <g transform="translate(128, 16)">
        <rect x="0" y="0" width="314" height="86" rx="4" fill="#FBF3E6" stroke="#D5C5AC" strokeWidth="1" />
        <text x="14" y="20" fill="#86776D" fontFamily="monospace" fontSize="9" letterSpacing="0.06em">
          AUTOENCODER RESIDUAL + 22 CV SIGNALS
        </text>
        <line x1="14" y1="27" x2="300" y2="27" stroke="#E2D4BD" strokeWidth="1" />
        <text x="14" y="44" fill="#332924" fontFamily="monospace" fontSize="10.5">
          Sharpness · Laplacian / FFT HF · Exposure
        </text>
        <text x="14" y="60" fill="#5E5149" fontFamily="monospace" fontSize="10">
          Immerkaar Noise σ · GLCM · 8x8 DCT Jump
        </text>
        <rect x="14" y="67" width="154" height="13" rx="2" fill="#DCEBD7" />
        <text x="19" y="77" fill="#235832" fontFamily="monospace" fontSize="8.5" fontWeight="bold">
          PCHIP QUALITY INDEX 0–100
        </text>
        <rect x="176" y="67" width="124" height="13" rx="2" fill="#F6D8D1" />
        <text x="182" y="77" fill="#9E2B1E" fontFamily="monospace" fontSize="8.5" fontWeight="bold">
          TARGET [X:142, Y:089]
        </text>
      </g>

      <text x="18" y="121" fill="#86776D" fontFamily="monospace" fontSize="8.5" letterSpacing="0.05em">
        256×256 CONV-AUTOENCODER · MULTI-HEAD MLP TRIAGE
      </text>
    </svg>
  );
}

export function DeepfakeSchematic() {
  return (
    <svg
      className="schematic-svg"
      viewBox="0 0 460 132"
      fill="none"
      role="img"
      aria-label="16-frame spatio-temporal deepfake detection and Grad-CAM isolines schematic"
    >
      <line x1="18" y1="60" x2="442" y2="60" stroke="#C8B89E" strokeWidth="1" strokeDasharray="2 3" />

      {/* Frame t-1 */}
      <g transform="translate(18, 16)">
        <rect x="0" y="0" width="96" height="86" rx="4" fill="#FBF3E6" stroke="#D5C5AC" strokeWidth="1" />
        <circle cx="48" cy="40" r="18" stroke="#B09E84" strokeWidth="1" strokeDasharray="3 2" />
        <text x="10" y="77" fill="#86776D" fontFamily="monospace" fontSize="8.5">FRAME t-1</text>
      </g>

      {/* Active Peak Frame t0 */}
      <g transform="translate(132, 10)">
        <rect x="0" y="0" width="196" height="98" rx="4" fill="#FBF3E6" stroke="#D95D24" strokeWidth="1.5" />
        {/* Face contour mesh */}
        <ellipse cx="56" cy="48" rx="24" ry="30" stroke="#332924" strokeWidth="1.1" strokeOpacity="0.65" />
        <path d="M 41 42 Q 47 38 53 42" stroke="#332924" strokeWidth="1.1" />
        <path d="M 59 42 Q 65 38 71 42" stroke="#332924" strokeWidth="1.1" />
        <path d="M 47 62 Q 56 67 65 62" stroke="#332924" strokeWidth="1.1" />
        {/* Grad-CAM Activation Isolines */}
        <ellipse cx="64" cy="45" rx="14" ry="12" stroke="#1F7A8C" strokeWidth="1.2" strokeDasharray="3 2" />
        <ellipse cx="64" cy="45" rx="8" ry="7" fill="#D95D24" fillOpacity="0.22" stroke="#D95D24" strokeWidth="1.4" />
        <circle cx="64" cy="45" r="2.2" fill="#D95D24" />
        {/* Telemetry Side */}
        <rect x="92" y="12" width="92" height="16" rx="2" fill="#F6D8D1" />
        <text x="98" y="23" fill="#9E2B1E" fontFamily="monospace" fontSize="8.5" fontWeight="bold">
          PEAK ANOMALY
        </text>
        <text x="92" y="45" fill="#332924" fontFamily="monospace" fontSize="9.5">
          Grad-CAM Map
        </text>
        <text x="92" y="60" fill="#5E5149" fontFamily="monospace" fontSize="9">
          EfficientNet-B5
        </text>
        <text x="92" y="75" fill="#1F7A8C" fontFamily="monospace" fontSize="9" fontWeight="bold">
          Bi-LSTM Seq
        </text>
        <text x="10" y="90" fill="#86776D" fontFamily="monospace" fontSize="8">FRAME t₀ (PEAK)</text>
      </g>

      {/* Frame t+1 */}
      <g transform="translate(346, 16)">
        <rect x="0" y="0" width="96" height="86" rx="4" fill="#FBF3E6" stroke="#D5C5AC" strokeWidth="1" />
        <circle cx="48" cy="40" r="18" stroke="#B09E84" strokeWidth="1" strokeDasharray="3 2" />
        <text x="10" y="77" fill="#86776D" fontFamily="monospace" fontSize="8.5">FRAME t+1</text>
      </g>

      <text x="18" y="121" fill="#86776D" fontFamily="monospace" fontSize="8.5" letterSpacing="0.05em">
        16 UNIFORM KEYFRAMES · BOUNDARY SEAM &amp; TEMPORAL DRIFT
      </text>
    </svg>
  );
}
