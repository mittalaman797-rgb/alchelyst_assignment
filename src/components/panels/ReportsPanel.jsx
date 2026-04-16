import Panel from "../common/Panel";
import StatusTag from "../common/StatusTag";

const ReportsPanel = ({ data }) => (
  <Panel title={data.title} icon={data.icon} iconColor={data.iconColor} count={data.count}>
    <table className="ac-table">
      <thead>
        <tr>
          <th>Entity</th>
          <th>Report</th>
          <th>Group</th>
          <th>Created</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {data.rows.map(row => (
          <tr key={row.id}>
            <td>{row.entity}</td>
            <td>{row.report}</td>
            <td>{row.group}</td>
            <td>{row.created}</td>
            <td><StatusTag status={row.status} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </Panel>
);

export default ReportsPanel;