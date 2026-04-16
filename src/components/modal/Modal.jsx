import { useState, useEffect } from "react";

const Modal = ({ data, onClose }) => {
  const [tab, setTab] = useState("Overview");
  const tabs = ["Overview", "Capital Balance", "Reconciliation", "NAV Pack"];

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  const stepIcon = (status) => {
    if (status === "done") return { cls: "ico-done", char: "✓" };
    if (status === "warn") return { cls: "ico-warn", char: "!" };
    return { cls: "ico-gray", char: "–" };
  };

  const amtClass = (v) => {
    if (typeof v === "string" && v.startsWith("+")) return "amt-pos";
    if (typeof v === "string" && v.startsWith("-")) return "amt-neg";
    return "amt-neu";
  };

  return (
    <div className="ac-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ac-modal">
        <div className="ac-modal-hd">
          <div>
            <div className="ac-modal-title">{data.title}</div>
            <div className="ac-modal-sub">{data.subtitle}</div>
          </div>

          <button className="ac-modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="ac-modal-tabs">
          {tabs.map((t) => (
            <button
              key={t}
              className={`ac-mtab ${t === tab ? "active" : ""}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="ac-modal-body">
          {tab === "Overview" && (
            <>
              {/* KPIs */}
              <div className="ac-kpi-row">
                {data.kpis.map((k, i) => (
                  <div key={i} className="ac-kpi-card">
                    <div className="ac-kpi-label">{k.label}</div>
                    <div className={`ac-kpi-val ${k.warn ? "warn" : ""}`}>
                      {k.value}
                    </div>
                    <div className="ac-kpi-sub">{k.sub}</div>
                  </div>
                ))}
              </div>

              {/* Workflow Steps */}
              <div className="ac-sec-label">Workflow steps</div>
              <div className="ac-wf-grid">
                {data.workflowSteps.map((step, i) => {
                  const { cls, char } = stepIcon(step.status);

                  const statusLabels = {
                    done: "Completed",
                    warn: "Awaiting client",
                    gray: "Not started",
                  };

                  return (
                    <div key={i} className="ac-wf-step">
                      <div className={`ac-wf-ico ${cls}`}>{char}</div>
                      <div>
                        <div className="ac-wf-step-name">{step.name}</div>
                        <div
                          className={`ac-wf-step-status ${
                            step.status === "warn" ? "warn" : ""
                          }`}
                        >
                          {statusLabels[step.status] || step.status}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Investors Table */}
              <div className="ac-sec-label">
                Investor capital tracking
              </div>

              <div className="ac-table-wrap">
                <table className="ac-table ac-inv-table">
                  <thead>
                    <tr>
                      <th>Investor</th>
                      <th>Opening</th>
                      <th>Subs</th>
                      <th>Redemptions</th>
                      <th>P&L</th>
                      <th>Fees</th>
                      <th>Closing</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {data.investors.map((inv, i) => (
                      <tr key={i}>
                        <td>{inv.name}</td>
                        <td className={`ac-amt ${amtClass(inv.opening)}`}>
                          {inv.opening}
                        </td>
                        <td className={`ac-amt ${amtClass(inv.subscriptions)}`}>
                          {inv.subscriptions}
                        </td>
                        <td className={`ac-amt ${amtClass(inv.redemptions)}`}>
                          {inv.redemptions}
                        </td>
                        <td className={`ac-amt ${amtClass(inv.pnl)}`}>
                          {inv.pnl}
                        </td>
                        <td className={`ac-amt ${amtClass(inv.fees)}`}>
                          {inv.fees}
                        </td>
                        <td className="ac-amt" style={{ fontWeight: 700 }}>
                          {inv.closing}
                        </td>
                        <td>
                          <span className="ac-inv-badge">
                            {inv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {tab !== "Overview" && (
            <div style={{ textAlign: "center", padding: "40px 0", color: "#888" }}>
              {tab} data coming soon
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;