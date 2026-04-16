import Panel from "../common/Panel";
import StatusTag from "../common/StatusTag";

const OtherWorkflowsPanel = ({ data }) => (
  <Panel title={data.title} icon={data.icon} iconColor={data.iconColor} count={data.count}>
    <table className="ac-table">
      <thead>
        <tr>
          <th>Fund</th>
          <th>Name</th>
          <th>Value date</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {data.rows.map(row => (
          <tr key={row.id}>
            <td>{row.fund.name}</td>
            <td>{row.name}</td>
            <td>{row.valueDate}</td>
            <td>
              {row.tags.map((t, i) => (
                <StatusTag key={i} status={t.type} />
              ))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </Panel>
);

export default OtherWorkflowsPanel;