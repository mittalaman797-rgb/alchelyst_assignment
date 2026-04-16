import Panel from "../common/Panel";
import StatusTag from "../common/StatusTag";

const PaymentsPanel = ({ data }) => (
  <Panel title={data.title} icon={data.icon} iconColor={data.iconColor} count={data.count} className="ac-col-full">
    <table className="ac-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Type</th>
          <th>Date</th>
          <th>Amount</th>
          <th>Description</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {data.rows.map(row => (
          <tr key={row.id}>
            <td>{row.id}</td>
            <td>{row.type}</td>
            <td>{row.valueDate}</td>
            <td>{row.amount}</td>
            <td>{row.description}</td>
            <td><StatusTag status={row.status} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  </Panel>
);

export default PaymentsPanel;