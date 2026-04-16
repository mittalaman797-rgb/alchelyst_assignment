import Icon from "./Icon";

const Panel = ({ title, icon, iconColor, count, children, actions, className = "" }) => (
  <div className={`ac-panel ${className}`}>
    <div className="ac-panel-head">
      <div className="ac-panel-title">
        <div className={`ac-panel-icon icon-${iconColor}`}>
          <Icon name={icon} />
        </div>
        {title}
        {count !== undefined && <span className="ac-badge">{count}</span>}
      </div>
      {actions && <div>{actions}</div>}
    </div>
    {children}
  </div>
);

export default Panel;