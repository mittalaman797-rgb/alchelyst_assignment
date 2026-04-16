import Icon from "../common/Icon";

const Topbar = ({ navTabs, activeTab, setActiveTab, user, date }) => (
  <header className="ac-topbar">
    <div className="ac-brand">
      <div className="ac-brand-icon">
        <Icon name="logo" size={16} />
      </div>
      <span>Allocate</span>
    </div>

    <nav className="ac-nav">
      {navTabs.map(tab => (
        <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={activeTab === tab.id ? "active" : ""}>
          {tab.label}
        </button>
      ))}
    </nav>

    <div className="date">
      {date}
      <div>{user.initials}</div>
    </div>
  </header>
);

export default Topbar;