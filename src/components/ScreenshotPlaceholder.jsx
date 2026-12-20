export function ScreenshotPlaceholder({ label }) {
  return (
    <div className="screenshot-placeholder">
      <p className="ph-kicker">Placeholder</p>
      <p className="ph-label">{label}</p>
      <p className="ph-note">Screenshot to be supplied</p>
    </div>
  );
}
