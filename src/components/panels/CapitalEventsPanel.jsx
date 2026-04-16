import { useState } from "react";
import Panel from "../common/Panel";
import PanelFooter from "../common/PanelFooter";
import StatusTag from "../common/StatusTag";

const CapitalEventsPanel = ({ data }) => {
  const [page, setPage] = useState(1);
  const perPage = 5;

  const rows = data.rows.slice((page - 1) * perPage, page * perPage);

  return (
    <Panel title={data.title} icon={data.icon} iconColor={data.iconColor} count={data.count}>
      <table className="ac-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Fund</th>
            <th>Type</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.fund}</td>
              <td>{row.type}</td>
              <td>{row.valueDate}</td>
              <td><StatusTag status={row.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>

      <PanelFooter
        info="Pagination"
        totalRows={data.totalRows}
        page={page}
        setPage={setPage}
      />
    </Panel>
  );
};

export default CapitalEventsPanel;