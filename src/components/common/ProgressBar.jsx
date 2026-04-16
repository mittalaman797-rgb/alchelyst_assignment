const ProgressBar = ({ value, color }) => (
  <div className="ac-prog-wrap">
    <div className="ac-prog-bar">
      <div className={`ac-prog-fill prog-${color}`} style={{ width: `${value}%` }} />
    </div>
    <span className="ac-prog-pct">{value}%</span>
  </div>
);

export default ProgressBar;