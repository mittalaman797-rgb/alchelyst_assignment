import { useState } from "react";
import Panel from "../common/Panel";
import PanelFooter from "../common/PanelFooter";
import ProgressBar from "../common/ProgressBar";
import StatusPill from "../common/StatusPill";

const NavWorkflowsPanel = ({ data, onRowClick }) => {
  const [page, setPage] = useState(1);
  const perPage = 5;

  const rows = data.rows.slice((page - 1) * perPage, page * perPage);
  const start = (page - 1) * perPage + 1;
  const end = Math.min(page * perPage, data.rows.length);

  return (
    <Panel title={data.title} icon={data.icon} iconColor={data.iconColor} count={data.count} className="ac-col-full">
      <div className="ac-table-wrap">
        <table className="ac-table">
          <thead>
            <tr>
              <th>Fund</th>
              <th>Workflow</th>
              <th>Value date</th>
              <th>Progress</th>
              <th>Step status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.id} onClick={() => onRowClick(row.modal)}>
                <td>
                  <div className="ac-fund-name">{row.fund.name}</div>
                  <div className="ac-fund-sub">{row.fund.sub}</div>
                </td>
                <td>{row.workflow}</td>
                <td>{row.valueDate}</td>
                <td><ProgressBar value={row.progress} color={row.progressColor} /></td>
                <td>
                  <div className="ac-pills">
                    {row.steps.map((s, i) => (
                      <StatusPill key={i} {...s} />
                    ))}
                  </div>
                </td>
                <td>›</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <PanelFooter
        info={`Showing ${start}–${end} of ${data.rows.length}`}
        totalRows={data.rows.length}
        page={page}
        setPage={setPage}
      />
    </Panel>
  );
};

export default NavWorkflowsPanel;