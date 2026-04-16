const StatusPill = ({ label, status }) => {
  const cls = {
    done: "pill-done",
    warn: "pill-warn",
    gray: "pill-gray",
    blue: "pill-blue"
  }[status] || "pill-gray";

  return (
    <span className={`ac-pill ${cls}`}>
      <span className="ac-pill-dot" />
      {label}
    </span>
  );
};

export default StatusPill;