const StatusTag = ({ status }) => {
  const map = {
    delivered: { cls: "tag-delivered", label: "Delivered" },
    initiated: { cls: "tag-initiated", label: "Initiated" },
    review: { cls: "tag-review", label: "Oversight review" },
    pending: { cls: "tag-pending", label: "Pending" },
    client: { cls: "tag-client", label: "Client review" }
  };

  const { cls, label } = map[status] || { cls: "tag-pending", label: status };

  return <span className={`ac-tag ${cls}`}>{label}</span>;
};

export default StatusTag;